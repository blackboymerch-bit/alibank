# AliBank UI and Flow Guidelines

## What was fixed
- The login page now loads first at `/`
- The broken hook usage in `Login.jsx` was corrected
- Protected routes now block dashboard access until login and PIN verification are completed
- A dedicated `/verify-pin` step now leads into `/dashboard`
- Global styles are properly loaded from `main.jsx`

## UX improvements added
- Smooth entrance animations for login, cards, panels, and action blocks
- Refined glassmorphism banking UI with stronger spacing and hierarchy
- Better mobile responsiveness for sidebar, cards, buttons, transactions, and form layouts
- Cleaner login experience with inline validation and better password visibility controls
- Motion-safe fallback for users who prefer reduced motion

## Route flow
1. `/` → Login page
2. Successful login → `/verify-pin`
3. Correct PIN → `/dashboard`
4. Any direct dashboard visit without auth → redirected back safely

## Demo credentials flow
- Use your backend login endpoint at `http://localhost:4000/auth/login`
- Demo PIN after login: `1234`

## Recommended next upgrades
- Replace localStorage token handling with secure auth state + refresh token strategy
- Add loading skeletons for cards and transactions
- Add bottom tab navigation for mobile bank-app feel
- Connect dashboard balances and transactions to live backend data
- Add logout action and session expiry handling
- Add biometric mock flow for mobile UX

## How to run in VS Code
### Frontend
```bash
npm install
npm run dev
```

### Backend
```bash
cd fluxpaybackend
npm install
node server.js
```

## Important note
If the backend is not running, login will show a helpful connection error instead of failing silently.
