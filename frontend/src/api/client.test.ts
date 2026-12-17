// Runtime validation coverage for: API request headers and HTTP errors.
import { afterEach, describe, expect, it, vi } from "vitest";
import { apiFetch } from "./client";

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("apiFetch", () => {
  it("adds JSON and development authorization headers", async () => {
    let requestUrl: RequestInfo | URL | undefined;
    let requestInit: RequestInit | undefined;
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
    expect(headers.get("Authorization")).toBe(
      import.meta.env.VITE_DEV_TOKEN
        ? `Bearer ${import.meta.env.VITE_DEV_TOKEN}`
        : null,
    );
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
});
