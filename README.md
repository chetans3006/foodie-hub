# Foodie Hub

React food ordering demo with a Gemini chat assistant. Needs Node 22.9 or newer.

## Run it

1. `npm install`
2. Copy `.env.example` to `.env` and set `GEMINI_API_KEY`.
3. In one terminal: `npm run server`
4. In another terminal: `npm start`, then open http://localhost:1234

Tests: `npm test`

## How the chat works

The browser sends messages to `server/`, which adds the menu and calls Gemini.
The API key stays on the server. The server reads the menu, coupons and fees
from `src/utils`, so changes there reach the assistant after a restart.

## Deploy

GitHub Pages only serves files, so the chat server needs a Node host.

1. Deploy this repository there with start command `node server/index.js`. Set
   `GEMINI_API_KEY` and `ALLOWED_ORIGINS` (your site's address) on the host.
2. Build the site with `CHAT_API_URL` set to the server's address.

Rate limits are kept in memory. They reset on restart and assume one server
instance behind one proxy. Also set a spending limit in your Google account.
