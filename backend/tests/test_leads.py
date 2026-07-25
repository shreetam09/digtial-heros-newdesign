"""Backend API tests for StoreLens /api/leads endpoints."""
import os
import uuid
import pytest
import requests
from dotenv import load_dotenv
from pathlib import Path

load_dotenv(Path(__file__).parent.parent / ".env")

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    # fallback: read from frontend .env
    with open("/app/frontend/.env") as f:
        for line in f:
            if line.startswith("REACT_APP_BACKEND_URL="):
                BASE_URL = line.split("=", 1)[1].strip().rstrip("/")

API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def unique_email():
    return f"TEST_{uuid.uuid4().hex[:10]}@storelens-test.io"


# --- root health
def test_api_root():
    r = requests.get(f"{API}/", timeout=15)
    assert r.status_code == 200
    assert r.json().get("message") == "StoreLens API"


# --- POST /api/leads create success
def test_create_lead_success(unique_email):
    payload = {
        "name": "TEST User",
        "email": unique_email,
        "store_url": "teststore.myshopify.com",
        "source": "final_cta",
    }
    r = requests.post(f"{API}/leads", json=payload, timeout=15)
    assert r.status_code == 200, r.text
    data = r.json()
    assert data["email"] == unique_email
    assert data["name"] == "TEST User"
    assert data["store_url"] == "teststore.myshopify.com"
    assert "id" in data and len(data["id"]) > 0
    assert "created_at" in data


# --- Duplicate -> 409
def test_create_lead_duplicate_returns_409(unique_email):
    payload = {"name": "TEST Dup", "email": unique_email, "store_url": "x.myshopify.com"}
    r = requests.post(f"{API}/leads", json=payload, timeout=15)
    assert r.status_code == 409
    assert "already" in r.json().get("detail", "").lower()


# --- Invalid email -> 422
def test_create_lead_invalid_email():
    r = requests.post(f"{API}/leads", json={"name": "X", "email": "notanemail"}, timeout=15)
    assert r.status_code == 422


# --- Missing name -> 422
def test_create_lead_missing_name():
    r = requests.post(f"{API}/leads", json={"name": "", "email": f"TEST_{uuid.uuid4().hex[:6]}@x.io"}, timeout=15)
    assert r.status_code == 422


# --- GET /api/leads (now requires auth). Verify unauth 401 and authed list contains created.
def test_list_leads_unauth_401():
    r = requests.get(f"{API}/leads", timeout=15)
    assert r.status_code == 401


def test_list_leads_contains_created(unique_email):
    s = requests.Session()
    lr = s.post(f"{API}/auth/login", json={"email": "admin@storelens.io", "password": "StoreLens#Admin2026"}, timeout=15)
    assert lr.status_code == 200, lr.text
    r = s.get(f"{API}/leads", timeout=15)
    assert r.status_code == 200
    leads = r.json()
    assert isinstance(leads, list)
    emails = [l.get("email") for l in leads]
    assert unique_email.lower() in [e.lower() for e in emails]
    # ensure no mongo _id leaked
    for l in leads[:5]:
        assert "_id" not in l
