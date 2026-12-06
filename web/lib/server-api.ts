import "server-only";

/** Server Component'ler API'yi doğrudan çağırır (tarayıcıya hiç gitmeden). */
export async function serverGet<T>(path: string): Promise<T | null> {
  const response = await fetch(`${process.env.API_URL}/api${path}`, { cache: "no-store" });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`API hatası: ${response.status}`);
  return (await response.json()) as T;
}
