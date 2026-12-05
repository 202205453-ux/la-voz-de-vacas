export const mediaBucket = "vacas-media";

export function safeImage(value: string | null | undefined) {
  if (!value) return null;
  if (/^\/images\/[a-z0-9/._-]+\.(jpg|jpeg|png|webp)$/i.test(value) && !value.includes("..")) return value;
  const address = URL.parse(value);
  const instance = URL.parse(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "");
  if (address && instance && address.origin === instance.origin &&
      address.pathname.startsWith(`/storage/v1/object/public/${mediaBucket}/`)) {
    return address.href;
  }
  return null;
}

export function safeLink(value: string | null | undefined) {
  if (!value) return null;
  if (/^\/(?![\/\\])[a-z0-9/?&=_#.%+-]*$/i.test(value)) return value;
  const address = URL.parse(value);
  if (address && ["https:", "http:"].includes(address.protocol) && !address.username && !address.password) return address.href;
  return null;
}

export const fold = (value: string) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
