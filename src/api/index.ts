/**
 * 一言
 */
export interface HitokotoResult {
  id?: number;
  hitokoto: string;
  type?: string;
  from?: string;
  from_who?: string;
  creator?: string;
  creator_uid?: number;
  reviewer?: number;
  commit_from?: string;
  created_at?: string;
  length?: number;
}

const REQUEST_TIMEOUT = 8000;

const fetchJson = async <T>(url: string): Promise<T> => {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error(`Request failed with status ${res.status}`);
    return (await res.json()) as T;
  } finally {
    window.clearTimeout(timeout);
  }
};

/**
 * 获取一言数据
 */
export const getHitokoto = async (): Promise<HitokotoResult> => {
  const result = await fetchJson<HitokotoResult>('https://v1.hitokoto.cn');
  if (!result || typeof result.hitokoto !== 'string' || !result.hitokoto.trim()) {
    throw new Error('Invalid hitokoto response');
  }
  return result;
};

export const getIpInfo = async (): Promise<unknown> => {
  return fetchJson<unknown>('https://suapi.net/api/ip/ipinfo_pro');
};
