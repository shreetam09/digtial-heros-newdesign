# Auth Testing Playbook (Google OAuth + Email/Password)

## Part A — Email/Password (JWT)

Step 1: MongoDB Verification
```
mongosh
use test_database
db.users.find({role: "admin"}).pretty()
db.users.findOne({role: "admin"}, {password_hash: 1})
```
Verify: bcrypt hash starts with `$2b$`, indexes exist on users.email (unique), login_attempts.identifier.

Step 2: API Testing
```
curl -c cookies.txt -X POST http://localhost:8001/api/auth/login -H "Content-Type: application/json" -d '{"email":"admin@storelens.io","password":"StoreLens#Admin2026"}'
cat cookies.txt
curl -b cookies.txt http://localhost:8001/api/auth/me
```
Login should return the user object and set `access_token` + `refresh_token` cookies. `/me` should return the same user.

Also test: register (new email), duplicate register (400), wrong password (401), 5 wrong passwords → 429 lockout.

## Part B — Emergent Google OAuth (session_token)

Step 1: Create Test User & Session
```
mongosh --eval "
use('test_database');
var userId = 'user_' + Date.now();
var sessionToken = 'test_session_' + Date.now();
db.users.insertOne({
  user_id: userId,
  email: 'test.user.' + Date.now() + '@example.com',
  name: 'Test User',
  picture: 'https://via.placeholder.com/150',
  role: 'user',
  created_at: new Date().toISOString()
});
db.user_sessions.insertOne({
  user_id: userId,
  session_token: sessionToken,
  expires_at: new Date(Date.now() + 7*24*60*60*1000).toISOString(),
  created_at: new Date().toISOString()
});
print('Session token: ' + sessionToken);
print('User ID: ' + userId);
"
```

Step 2: Test Backend API
```
curl -X GET "https://analytics-unified-2.preview.emergentagent.com/api/auth/me" -H "Authorization: Bearer YOUR_SESSION_TOKEN"
curl -X GET "https://analytics-unified-2.preview.emergentagent.com/api/leads" -H "Authorization: Bearer YOUR_SESSION_TOKEN"
```

Step 3: Browser Testing
```
await page.context.add_cookies([{
    "name": "session_token",
    "value": "YOUR_SESSION_TOKEN",
    "domain": "analytics-unified-2.preview.emergentagent.com",
    "path": "/",
    "httpOnly": true,
    "secure": true,
    "sameSite": "None"
}]);
await page.goto("https://analytics-unified-2.preview.emergentagent.com/dashboard");
```

Quick Debug / Cleanup
```
mongosh --eval "
use('test_database');
db.users.deleteMany({email: /test\.user\./});
db.user_sessions.deleteMany({session_token: /test_session/});
"
```

Success Indicators
- /api/auth/me returns user data (both cookie and Bearer)
- /dashboard loads without redirect for authed user; redirects to /login when unauthenticated
- GET /api/leads returns 401 without auth, 200 with auth
- Logout clears cookies and /me returns 401 after

Notes
- The full Google login redirect (auth.emergentagent.com) cannot be automated; simulate by inserting session in DB (Part B Step 1).
- POST /api/leads (trial signup form) remains PUBLIC by design.
