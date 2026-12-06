/** Tarayıcı tarafı API istemcisi. İstekler Next üzerinden .NET API'ye gider (/api rewrite). */

type ProblemDetails = {
  title?: string;
  status?: number;
  errors?: Record<string, string[]>;
};

export class ApiError extends Error {
  constructor(
    public readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

function toMessage(problem: ProblemDetails | null, status: number) {
  if (problem?.errors) return Object.values(problem.errors).flat().join(" ");
  if (problem?.title) return problem.title;
  if (status === 401) return "Bu işlem için giriş yapmalısınız.";
  if (status === 403) return "Bu işlem için yetkiniz yok.";
  return `Beklenmeyen hata (${status}).`;
}

export async function api<T>(
  path: string,
  options: { token?: string; method?: string; body?: unknown } = {},
): Promise<T> {
  const response = await fetch(`/api${path}`, {
    method: options.method ?? "GET",
    headers: {
      "Content-Type": "application/json",
      ...(options.token ? { Authorization: `Bearer ${options.token}` } : {}),
    },
    body: options.body === undefined ? undefined : JSON.stringify(options.body),
  });

  if (!response.ok) {
    const problem = (await response.json().catch(() => null)) as ProblemDetails | null;
    throw new ApiError(response.status, toMessage(problem, response.status));
  }
  return (await response.json()) as T;
}
