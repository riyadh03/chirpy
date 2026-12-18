// Runtime validation coverage for: API request headers and HTTP errors.
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { apiFetch, TOKEN_KEY } from "./client";

const storage = new Map<string, string>();

afterEach(() => {
  vi.unstubAllGlobals();
});

beforeEach(() => {
  storage.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
    removeItem: (key: string) => storage.delete(key),
  });
});

describe("apiFetch", () => {
  it("adds JSON and localStorage authorization headers", async () => {
    let requestUrl: RequestInfo | URL | undefined;
    let requestInit: RequestInit | undefined;
    storage.set(TOKEN_KEY, "test-token");
    vi.stubGlobal(
      "fetch",
      async (input: RequestInfo | URL, init?: RequestInit) => {
        requestUrl = input;
        requestInit = init;
        return new Response("{}", { status: 200 });
      },
    );

    await apiFetch("/posts", { headers: { "X-Request-Id": "test" } });

    expect(requestUrl).toBe(`${import.meta.env.VITE_API_URL}/posts`);
    const headers = new Headers(requestInit?.headers);
    expect(headers.get("Content-Type")).toBe("application/json");
    expect(headers.get("Authorization")).toBe("Bearer test-token");
    expect(headers.get("X-Request-Id")).toBe("test");
  });

  it("throws the backend error message for unsuccessful responses", async () => {
    vi.stubGlobal(
      "fetch",
      async () =>
        new Response(JSON.stringify({ error: "Post invalide" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        }),
    );

    await expect(apiFetch("/posts")).rejects.toThrow("Post invalide");
  });

  it("signals logout on 401 only when a token was sent", async () => {
    const dispatchEvent = vi.fn();
    vi.stubGlobal("window", { dispatchEvent });
    vi.stubGlobal(
      "fetch",
      async () =>
        new Response(JSON.stringify({ error: "Unauthorized" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        }),
    );

    await expect(apiFetch("/auth/login")).rejects.toThrow("Unauthorized");
    expect(dispatchEvent).not.toHaveBeenCalled();

    storage.set(TOKEN_KEY, "test-token");
    await expect(apiFetch("/posts")).rejects.toThrow("Unauthorized");
    expect(dispatchEvent).toHaveBeenCalledWith(
      expect.objectContaining({ type: "chirpy:logout" }),
    );
  });
});
