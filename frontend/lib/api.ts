const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8002";

interface RequestConfig extends RequestInit {
  timeout?: number;
}

class ApiError extends Error {
  constructor(message: string, public status?: number, public data?: unknown) {
    super(message);
    this.name = "ApiError";
  }
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_URL) {
    this.baseUrl = baseUrl;
  }

  private getToken(): string | null {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("api_token");
  }

  private getHeaders(extra?: Record<string, string>): HeadersInit {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...extra,
    };

    const token = this.getToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }

    return headers;
  }

  private async handleResponse<T>(res: Response): Promise<T> {
    if (!res.ok) {
      let errorMessage = "API Error";
      let errorData: unknown = null;

      try {
        const contentType = res.headers.get("content-type");
        if (contentType?.includes("application/json")) {
          errorData = await res.json();
          errorMessage =
            (errorData as { detail?: string })?.detail ||
            (errorData as { message?: string })?.message ||
            errorMessage;
        } else {
          errorMessage = await res.text();
        }
      } catch {
        // Ignore parsing errors
      }

      throw new ApiError(errorMessage, res.status, errorData);
    }

    const contentType = res.headers.get("content-type");
    if (contentType?.includes("application/json")) {
      return res.json();
    }

    return res.text() as T;
  }

  private async request<T>(
    path: string,
    config: RequestConfig = {}
  ): Promise<T> {
    const { timeout = 30000, ...restConfig } = config;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
      const res = await fetch(`${this.baseUrl}${path}`, {
        ...restConfig,
        signal: controller.signal,
        headers: this.getHeaders(config.headers as Record<string, string>),
      });

      return this.handleResponse<T>(res);
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        throw new ApiError("Request timeout", 408);
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async get<T>(path: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(path, { ...config, method: "GET" });
  }

  async post<T, B = unknown>(
    path: string,
    body: B,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(path, {
      ...config,
      method: "POST",
      body: JSON.stringify(body),
    });
  }

  async put<T, B = unknown>(
    path: string,
    body: B,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(path, {
      ...config,
      method: "PUT",
      body: JSON.stringify(body),
    });
  }

  async patch<T, B = unknown>(
    path: string,
    body: B,
    config?: RequestConfig
  ): Promise<T> {
    return this.request<T>(path, {
      ...config,
      method: "PATCH",
      body: JSON.stringify(body),
    });
  }

  async delete<T = void>(path: string, config?: RequestConfig): Promise<T> {
    return this.request<T>(path, { ...config, method: "DELETE" });
  }
}

export const api = new ApiClient();
export { ApiError };
