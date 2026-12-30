# Foodie Hub

React food ordering demo with a Gemini chat assistant. Needs Node 22.9 or newer.

## Run it

1. `npm install`
2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`.
3. `npm start` runs the site and the chat server. Open http://localhost:1234

http://localhost:3001/api/health shows `"chat":true` once the key is found.

Tests: `npm test`

## How the chat works

The browser sends messages to `server/`, which adds the menu and calls Gemini.
The API key stays on the server. The server reads the menu, coupons and fees
from `src/utils`, so changes there reach the assistant after a restart.

## Deploy on Vercel

`vercel.json` builds the site and runs the chat server as a function under
`/api`, so both share one address.

1. In the Vercel project, open Settings, then Environment Variables, and add
   `GEMINI_API_KEY`.
2. Redeploy. New variables only reach new deployments.
3. Check that `/api/health` on your site shows `"chat":true`.

GitHub Pages cannot run the chat server. A site hosted there must be built with
`CHAT_API_URL` set to the Vercel address, and that Vercel project needs
`ALLOWED_ORIGINS` set to the Pages address.

Rate limits are kept in memory. On Vercel each running copy counts separately
and restarts from zero, so also set a spending limit in your Google account.
