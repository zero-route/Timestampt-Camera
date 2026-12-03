type AddressParts = {
  district?: string | null;
  city?: string | null;
  subregion?: string | null;
  region?: string | null;
  postalCode?: string | null;
  country?: string | null;
};

export function formatAddress(parts: AddressParts): string[] {
  const candidates = [parts.city, parts.district].filter((v): v is string => Boolean(v));
  const kecamatan = candidates.find((v) => /^(kecamatan|kec\.)/i.test(v)) || candidates[0];
  const kabupaten = parts.subregion || parts.region;
  const area = [...new Set([kecamatan, kabupaten].filter(Boolean))].join(", ");
  const line = [area, parts.postalCode].filter(Boolean).join(" ");
  return [line, parts.country || ""].filter(Boolean);
}
