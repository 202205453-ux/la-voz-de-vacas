import { NextResponse, type NextRequest } from "next/server";
import { sessionClient } from "@/lib/session";

export async function GET(request: NextRequest) {
  const client = await sessionClient();
  const code = request.nextUrl.searchParams.get("code");
  const token = request.nextUrl.searchParams.get("token_hash");
  const destination = request.nextUrl.clone();
  destination.pathname = "/cuenta";
  destination.search = "";
  const result = client && (code ? await client.auth.exchangeCodeForSession(code)
    : token ? await client.auth.verifyOtp({ type: "email", token_hash: token }) : null);
  if (!result || result.error) destination.searchParams.set("confirmacion", "error");
  return NextResponse.redirect(destination);
}
