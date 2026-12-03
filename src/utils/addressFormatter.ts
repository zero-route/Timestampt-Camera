export function formatAddress(parts: {
  street?: string | null;
  district?: string | null;
  city?: string | null;
  region?: string | null;
  postalCode?: string | null;
}): string {
  const values = [parts.street, parts.district, parts.city || parts.region, parts.postalCode]
    .map((v) => v?.trim())
    .filter((v): v is string => Boolean(v));
  return [...new Set(values)].join(", ") || "Alamat tidak tersedia";
}
