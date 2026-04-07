# Pre-Refactor Audit

1. Variables like 'd', 'x', 'arr' are meaningless and unclear.
2. Function handleAll() is too long (~60 lines) and handles multiple responsibilities.
3. API URLs are hardcoded multiple times.
4. Entire logic exists in one file (app.js) — no separation of concerns.
5. No comments explaining logic.
6. Database logic mixed with request handling.
7. No environment variables used.