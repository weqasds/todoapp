// src/api/tauriHttpClient.ts
import { fetch } from '@tauri-apps/plugin-http';
import { getStoredJWT, isJWTExpired, clearStoredJWT } from '../utils/jwt';

type Method = 'GET' | 'POST' | 'PUT' | 'DELETE';

interface RequestOptions {
  url: string;
  method?: Method;
  params?: Record<string, any>;
  data?: any;
  headers?: Record<string, string>;
  requestId?: string; // 用于取消
  auth?: boolean; // 是否需要JWT认证
}

const controllers = new Map<string, AbortController>();

// 获取认证头
function getAuthHeaders(): Record<string, string> | null {
  const token = getStoredJWT();
  
  // 如果没有 token，返回 null 而不是抛出错误
  if (!token) {
    return null;
  }
  
  // 如果 token 过期，清除并返回 null
  if (isJWTExpired(token)) {
    clearStoredJWT();
    return null;
  }
  
  return {
    'Authorization': `Bearer ${token}`,
  };
}

async function request<T = any>(opts: RequestOptions): Promise<T> {
  const {
    url,
    method = 'GET',
    params,
    data,
    headers,
    requestId,
    auth = false,
  } = opts;

  const controller = new AbortController();
  if (requestId) controllers.set(requestId, controller);

  // 拼接 URL 查询参数
  const query = params
    ? '?' + new URLSearchParams(
        Object.entries(params).map(([k, v]) => [k, String(v)])
      ).toString()
    : '';

  const fullUrl = url + query;

  // 准备请求头
  let requestHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(headers || {}),
  };

  // 添加认证头
  if (auth) {
    try {
      const authHeaders = getAuthHeaders();
      requestHeaders = { ...requestHeaders, ...authHeaders };
    } catch (error) {
      if (requestId) controllers.delete(requestId);
      throw error;
    }
  }

  try {
    const response = await fetch(fullUrl, {
      method,
      headers: requestHeaders,
      body: data ? JSON.stringify(data) : undefined,
      signal: controller.signal,
    });

    if (requestId) controllers.delete(requestId);

    // 处理认证失败
    if (response.status === 401) {
      clearStoredJWT();
      throw new Error('Authentication failed: Invalid or expired token');
    }

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText}`);
    }

    // 默认按 JSON 解析
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      return (await response.json()) as T;
    } else {
      return (await response.text()) as unknown as T;
    }
  } catch (error) {
    if (requestId) controllers.delete(requestId);
    throw error;
  }
}

export const api = {
  get<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: Omit<RequestOptions, "url" | "method">
  ) {
    return request<T>({ url, method: "GET", params, ...config });
  },

  post<T = any>(
    url: string,
    data?: any,
    config?: Omit<RequestOptions, "url" | "method">
  ) {
    return request<T>({ url, method: "POST", data, ...config });
  },

  put<T = any>(
    url: string,
    data?: any,
    config?: Omit<RequestOptions, "url" | "method">
  ) {
    return request<T>({ url, method: "PUT", data, ...config });
  },

  delete<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: Omit<RequestOptions, "url" | "method">
  ) {
    return request<T>({ url, method: "DELETE", params, ...config });
  },

  // 需要认证的请求方法
  authGet<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: Omit<RequestOptions, "url" | "method" | "auth" | "data">
  ) {
    return request<T>({ url, method: "GET", params, auth: true, ...config });
  },

  authPost<T = any>(
    url: string,
    data?: any,
    config?: Omit<RequestOptions, "url" | "method" | "auth">
  ) {
    return request<T>({ url, method: "POST", data, auth: true, ...config });
  },

  authPut<T = any>(
    url: string,
    data?: any,
    config?: Omit<RequestOptions, "url" | "method" | "auth">
  ) {
    return request<T>({ url, method: "PUT", data, auth: true, ...config });
  },

  authDelete<T = any>(
    url: string,
    params?: Record<string, any>,
    config?: Omit<RequestOptions, "url" | "method" | "auth">
  ) {
    return request<T>({ url, method: "DELETE", params, auth: true, ...config });
  },

  cancelRequest(requestId: string) {
    const ctrl = controllers.get(requestId);
    if (ctrl) {
      ctrl.abort();
      controllers.delete(requestId);
    }
  },

  cancelAllRequest() {
    controllers.forEach((ctrl) => ctrl.abort());
    controllers.clear();
  },
};
