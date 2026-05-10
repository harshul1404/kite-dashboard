/**
 * Usage: npx tsx scripts/get-token.ts <request_token>
 *
 * Exchanges a Kite request_token for an access_token.
 * Requires KITE_API_KEY and KITE_API_SECRET in backend/.env
 */
import "dotenv/config";
import crypto from "crypto";

const requestToken = process.argv[2];
if (!requestToken) {
  console.error("Usage: npx tsx scripts/get-token.ts <request_token>");
  process.exit(1);
}

const apiKey = process.env.KITE_API_KEY;
const apiSecret = process.env.KITE_API_SECRET;

if (!apiKey || !apiSecret) {
  console.error("KITE_API_KEY and KITE_API_SECRET must be set in backend/.env");
  process.exit(1);
}

const checksum = crypto
  .createHash("sha256")
  .update(`${apiKey}${requestToken}${apiSecret}`)
  .digest("hex");

const response = await fetch("https://api.kite.trade/session/token", {
  method: "POST",
  headers: { "X-Kite-Version": "3", "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ api_key: apiKey, request_token: requestToken, checksum }),
});

const data = (await response.json()) as { data?: { access_token?: string }; message?: string };

if (!response.ok || !data.data?.access_token) {
  console.error("Failed:", data.message ?? JSON.stringify(data));
  process.exit(1);
}

console.log("\nAccess token obtained. Add this to backend/.env:\n");
console.log(`KITE_ACCESS_TOKEN=${data.data.access_token}\n`);
