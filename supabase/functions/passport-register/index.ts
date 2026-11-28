import { createClient } from "npm:@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

function isUuid(value: unknown): value is string {
  return typeof value === "string" &&
    /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

function isSecret(value: unknown): value is string {
  return typeof value === "string" && /^[0-9a-f]{64}$/i.test(value);
}

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
}

function cleanProfile(value: any) {
  if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("PROFILE_INVALID");
  return {
    nickname: typeof value.nickname === "string" ? value.nickname.trim().slice(0, 40) : "",
    nicknameType: value.nicknameType === "club" ? "club" : "own",
    clubNickname: typeof value.clubNickname === "string" ? value.clubNickname.trim().slice(0, 40) : "",
    flagCountry: typeof value.flagCountry === "string" && /^[a-z]{2}$/i.test(value.flagCountry)
      ? value.flagCountry.toLowerCase() : "gb",
    avatarSource: value.avatarSource === "generated" ? "generated" : "photo",
    createdAt: typeof value.createdAt === "number" ? value.createdAt : Date.now(),
  };
}

function diffProfiles(before: Record<string, unknown>, after: Record<string, unknown>) {
  const changes: Record<string, { from: unknown; to: unknown }> = {};
  for (const key of ["nickname", "nicknameType", "clubNickname", "flagCountry", "avatarSource"]) {
    if ((before?.[key] ?? null) !== (after?.[key] ?? null)) {
      changes[key] = { from: before?.[key] ?? null, to: after?.[key] ?? null };
    }
  }
  return changes;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "METHOD_NOT_ALLOWED" }, 405);

  try {
    const body = await req.json();
    if (!isUuid(body?.requestId)) return json({ error: "REQUEST_ID_INVALID" }, 400);
    if (!isSecret(body?.newSecret)) return json({ error: "NEW_SECRET_INVALID" }, 400);

    const previousId = typeof body.previousId === "string" && body.previousId.trim()
      ? body.previousId.trim().slice(0, 80) : null;
    const legacyClaim = body.legacyClaim === true;
    if (previousId && legacyClaim && body.previousSecret) return json({ error: "LEGACY_CLAIM_INVALID" }, 400);
    if (previousId && !legacyClaim && !isSecret(body.previousSecret)) {
      return json({ error: "OWNERSHIP_PROOF_REQUIRED" }, 401);
    }
    if (!previousId && (legacyClaim || body.previousSecret)) {
      return json({ error: "INITIAL_REGISTRATION_INVALID" }, 400);
    }

    const profile = cleanProfile(body.profile);
    const previousProfileInput = previousId && legacyClaim ? cleanProfile(body.previousProfile || {}) : {};
    const url = Deno.env.get("SUPABASE_URL");
    const keysRaw = Deno.env.get("SUPABASE_SECRET_KEYS");
    const keys = keysRaw ? JSON.parse(keysRaw) : {};
    const serviceKey = keys.default || Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
    if (!url || !serviceKey) return json({ error: "SERVER_CONFIGURATION_ERROR" }, 500);

    const admin = createClient(url, serviceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const clientIp = req.headers.get("cf-connecting-ip") ||
      req.headers.get("x-real-ip") ||
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const { data: allowed, error: limitError } = await admin.rpc(
      "check_passport_registration_rate_limit", { p_ip: clientIp },
    );
    if (limitError) throw limitError;
    if (allowed !== true) return json({ error: "RATE_LIMITED" }, 429);

    let previousProfile: Record<string, unknown> = previousProfileInput;
    if (previousId && !legacyClaim) {
      const { data, error } = await admin.from("passport_registry")
        .select("profile").eq("passport_id", previousId).maybeSingle();
      if (error) throw error;
      if (!data) return json({ error: "PASSPORT_NOT_REGISTERED" }, 409);
      previousProfile = data.profile || {};
    }

    const { data, error } = await admin.rpc("issue_passport_registration", {
      p_request_id: body.requestId,
      p_previous_id: previousId,
      p_previous_secret_hash: previousId && !legacyClaim ? await sha256(body.previousSecret) : null,
      p_new_secret_hash: await sha256(body.newSecret),
      p_legacy_claim: legacyClaim,
      p_profile: profile,
      p_previous_profile: previousProfile,
      p_changes: diffProfiles(previousProfile, profile),
    });
    if (error) {
      const message = String(error.message || "REGISTRATION_FAILED");
      const status = /OWNERSHIP_PROOF_FAILED/.test(message) ? 401
        : /PASSPORT_NOT_REGISTERED|ALREADY_SUPERSEDED|LEGACY_PASSPORT_ALREADY_CLAIMED/.test(message) ? 409
        : 400;
      return json({ error: message }, status);
    }
    return json({
      passport_id: data.passport_id,
      previous_id: data.previous_id,
      event_type: data.event_type,
      replayed: data.replayed === true,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "REGISTRATION_FAILED";
    return json({ error: message }, 400);
  }
});
