# Kite Portfolio Tracker

A mobile app (React Native / Expo) that syncs your Zerodha Kite holdings and shows 24-hour NSE market updates for each stock you hold.

## Architecture Overview

```
Kite-Portfolio-App/
├── backend/     # Node.js/TypeScript API server (port 3001)
├── mobile/      # Expo React Native app
└── nse-lib/     # Forked NSE-MCP — NSE + Yahoo Finance data library
```

**Data flow:** Mobile → Backend → Kite API (holdings/LTP) + NSE-MCP library (24h events)

---

## Prerequisites

- Node.js 20+
- npm 8+
- Expo CLI: `npm install -g expo-cli` (or use `npx expo`)
- Xcode (iOS Simulator) or Android Studio (Android Emulator)
- A Zerodha Kite Connect developer account ([kite.trade](https://kite.trade))

---

## One-Time Setup

### 1. Build the NSE library

```bash
cd nse-lib
npm install
npm run build
cd ..
```

### 2. Configure the backend

```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```
KITE_API_KEY=your_api_key
KITE_API_SECRET=your_api_secret
KITE_ACCESS_TOKEN=     # fill in after the daily token step below
PORT=3001
```

### 3. Install mobile dependencies

```bash
cd mobile
npm install
cd ..
```

---

## Daily: Refresh Your Kite Access Token

Kite access tokens expire at midnight IST every day. Each morning:

1. Visit this URL in your browser (replace `YOUR_API_KEY`):
   ```
   https://kite.zerodha.com/connect/login?api_key=YOUR_API_KEY&v=3
   ```

2. Log in with your Zerodha credentials. You'll be redirected to your registered redirect URL with `?request_token=xxxxxxxx` in the query string. Copy the `request_token` value.

3. Exchange it for an access token:
   ```bash
   cd backend
   npx tsx scripts/get-token.ts <request_token>
   ```

4. The script prints the new `KITE_ACCESS_TOKEN`. Paste it into `backend/.env`.

5. Restart the backend if it's already running.

---

## Running the App

### Terminal 1 — Backend

```bash
cd backend
npm run dev
```

The API will be available at `http://localhost:3001`. Verify with:
```bash
curl http://localhost:3001/health
```

### Terminal 2 — Mobile App

```bash
cd mobile
npx expo start --ios     # iOS Simulator
npx expo start --android # Android Emulator
```

For Android Emulator, the app automatically uses `10.0.2.2` instead of `localhost` to reach the backend.

**Physical device:** Find your Mac's LAN IP with `ipconfig getifaddr en0`, then update `mobile/constants/config.ts`.

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/api/holdings` | All Kite holdings with LTP and P&L |
| GET | `/api/updates` | 24h NSE events for all holdings |
| GET | `/api/holdings/:symbol` | 24h events for a single stock |

---

## Mobile App Features

**Portfolio Tab**
- Live holdings list with symbol, quantity, avg price, LTP
- Color-coded day change % (green = gain, red = loss)
- Overall portfolio summary (invested, current value, total P&L)
- Auto-refreshes every 60 seconds; pull-to-refresh also available

**Updates Tab**
- Aggregated feed of 24h NSE events across all holdings:
  - Corporate announcements
  - Bulk deals (≥0.5% of float in one session)
  - Block deals (negotiated large trades)
  - Insider trading disclosures
  - Corporate actions (dividends, splits, bonus)
- Auto-refreshes every 5 minutes (matching NSE cache TTL)

---

## Notes

- NSE data is typically delayed ~15 minutes during market hours
- `searchBySymbol` from NSE-MCP fetches only the last 1 day of data for the Updates feed
- If NSE returns empty arrays for a stock on quiet days, that is expected — not an error
- The Kite `last_price` field reflects the last traded price; it does not update in real-time outside market hours
