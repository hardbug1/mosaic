import { createClient } from "@insforge/sdk";

const baseUrl = process.env.NEXT_PUBLIC_INSFORGE_URL;
const anonKey = process.env.NEXT_PUBLIC_INSFORGE_ANON_KEY;

if (!baseUrl || !anonKey) {
  const missing = [
    !baseUrl ? "NEXT_PUBLIC_INSFORGE_URL" : null,
    !anonKey ? "NEXT_PUBLIC_INSFORGE_ANON_KEY" : null,
  ].filter(Boolean);

  throw new Error(
    `Missing InsForge environment variable(s): ${missing.join(", ")}. Add them to your local env using .env.example as the reference.`,
  );
}

export const insforge = createClient({
  baseUrl,
  anonKey,
});
