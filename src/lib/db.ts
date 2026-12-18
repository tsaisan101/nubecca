import { neon } from "@neondatabase/serverless";

// Neon's HTTP driver works on Cloudflare Workers (no TCP sockets needed).
export function sql() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL is not set");
  return neon(url);
}
