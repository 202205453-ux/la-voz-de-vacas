import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { cache } from "react";

export async function getRegistrationSettings() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  try {
    const response = await fetch(new URL("/auth/v1/settings", url), {
      headers: { apikey: key },
      cache: "no-store",
      signal: AbortSignal.timeout(3500),
    });
    if (!response.ok) return null;
    const settings: { disable_signup?: boolean; mailer_autoconfirm?: boolean; external?: { email?: boolean } } = await response.json();
    if (typeof settings.mailer_autoconfirm !== "boolean") return null;
    return {
      enabled: settings.disable_signup !== true && settings.external?.email !== false,
      automatic: settings.mailer_autoconfirm,
    };
  } catch {
    return null;
  }
}

export async function sessionClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;

  const store = await cookies();
  return createServerClient(url, key, {
    cookieOptions: { httpOnly: true },
    cookies: {
      getAll: () => store.getAll(),
      setAll(values) {
        try {
          values.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // En Server Components, el proxy ya refresca las cookies.
        }
      },
    },
  });
}

export const getSession = cache(async () => {
  const client = await sessionClient();
  if (!client) return { client, user: null };
  const { data } = await client.auth.getUser();
  return { client, user: data.user };
});

export function getDisplayName(metadata?: Record<string, unknown>): string {
  for (const value of [metadata?.display_name, metadata?.full_name, metadata?.name]) {
    if (typeof value === "string" && value.trim()) {
      return value.trim().replace(/\s+/g, " ").slice(0, 80);
    }
  }
  return "";
}

export const editorialAccess = cache(async () => {
  const { client, user } = await getSession();
  if (!client || !user) return { client, user, editor: false, unavailable: false };
  const { data, error } = await client.from("vacas_editors").select("id").eq("id", user.id).maybeSingle();
  return { client, user, editor: Boolean(data), unavailable: Boolean(error) };
});
