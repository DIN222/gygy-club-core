import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "https://din222.github.io",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json",
};

function response(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

function cleanText(value: unknown, max = 120): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function cleanProfile(value: unknown) {
  const p = value && typeof value === "object" ? value as Record<string, unknown> : {};
  const nicknameType = p.nicknameType === "club" ? "club" : "own";
  return {
    nickname: cleanText(p.nickname, 40),
    nicknameType,
    clubNickname: cleanText(p.clubNickname, 40),
    avatarSource: p.avatarSource === "generated" ? "generated" : "photo",
    flagCountry: cleanText(p.flagCountry, 8).toLowerCase() || "gb",
    createdAt: Number.isFinite(Number(p.createdAt)) ? Number(p.createdAt) : Date.now(),
  };
}

function changedFields(oldProfile: Record<string, unknown>, next: Record<string, unknown>) {
  const fields = ["nickname", "nicknameType", "clubNickname", "avatarSource", "flagCountry"];
  const changed = fields.filter((key) => (oldProfile?.[key] ?? null) !== (next?.[key] ?? null));
  const pick = (source: Record<string, unknown>) =>
    Object.fromEntries(fields.filter((key) => source?.[key] !== undefined).map((key) => [key, source[key]]));
  return { changed, previous: pick(oldProfile || {}), current: pick(next) };
}

async function sha256(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return response(405, { error: "METHOD_NOT_ALLOWED" });

  const origin = req.headers.get("origin");
  if (origin && origin !== "https://din222.github.io") {
    return response(403, { error: "ORIGIN_NOT_ALLOWED" });
  }

  try {
    const body = await req.json();
    const requestId = cleanText(body?.requestId, 64);
    const previousId = cleanText(body?.previousId, 80) || null;
    const previousSecret = cleanText(body?.previousSecret, 128);
    const newSecret = cleanText(body?.newSecret, 128);
    const legacyClaim = body?.legacyClaim === true;

    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(requestId)) {
      return response(400, { error: "REQUEST_ID_INVALID" });
    }
    if (!/^[0-9a-f]{64}$/i.test(newSecret)) {
      return response(400, { error: "NEW_SECRET_INVALID" });
    }
    if (previousSecret && !/^[0-9a-f]{64}$/i.test(previousSecret)) {
      return response(400, { error: "PREVIOUS_SECRET_INVALID" });
    }
    if (legacyClaim && (!previousId || previousSecret)) {
      return response(400, { error: "LEGACY_CLAIM_INVALID" });
    }
    if (!legacyClaim && previousId && !previousSecret) {
      return response(400, { error: "OWNERSHIP_PROOF_REQUIRED" });
    }

    const profile = cleanProfile(body?.profile);
    const previousProfile = cleanProfile(body?.previousProfile);
    const changes = changedFields(previousProfile, profile);

    const supabaseUrl = Deno.env.get("SUPABASE_URL");
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!supabaseUrl || !serviceKey) {
      console.error("Passport registration secrets are not configured");
      return response(503, { error: "REGISTRATION_SERVICE_UNAVAILABLE" });
    }

    const admin = createClient(supabaseUrl, serviceKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const { data, error } = await admin.rpc("issue_passport_registration", {
      p_request_id: requestId,
      p_previous_id: previousId,
      p_previous_secret_hash: previousSecret ? await sha256(previousSecret) : null,
      p_new_secret_hash: await sha256(newSecret),
      p_legacy_claim: legacyClaim,
      p_profile: profile,
      p_previous_profile: previousProfile,
      p_changes: changes,
    });

    if (error) {
      const known = [
        "LEGACY_PASSPORT_ALREADY_CLAIMED",
        "PASSPORT_NOT_REGISTERED",
        "PASSPORT_ALREADY_SUPERSEDED",
        "OWNERSHIP_PROOF_FAILED",
        "REQUEST_ID_CONFLICT",
        "INITIAL_REGISTRATION_INVALID",
        "LEGACY_CLAIM_INVALID",
      ];
      const code = known.find((item) => error.message?.includes(item)) || "REGISTRATION_FAILED";
      const status = code === "REGISTRATION_FAILED" ? 400 : 409;
      return response(status, { error: code });
    }

    return response(200, data as Record<string, unknown>);
  } catch (error) {
    console.error("Passport registration failed", error);
    return response(500, { error: "REGISTRATION_SERVICE_ERROR" });
  }
});
