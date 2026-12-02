export function buildMlsaUrl(baseUrl: string, ambassadorId: string): string {
  const hashIndex = baseUrl.indexOf("#");
  const url = hashIndex === -1 ? baseUrl : baseUrl.slice(0, hashIndex);
  const hash = hashIndex === -1 ? "" : baseUrl.slice(hashIndex);
  const separator = url.includes("?")
    ? url.endsWith("?") || url.endsWith("&")
      ? ""
      : "&"
    : "?";

  return `${url}${separator}wt.mc_id=studentamb_${ambassadorId}${hash}`;
}
