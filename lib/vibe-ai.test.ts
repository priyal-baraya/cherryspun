// Talks to a fake server, so it never uses up the real limit.
import { createServer, type Server, type ServerResponse } from "node:http";
import type { AddressInfo } from "node:net";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { readVibe } from "./vibe";

let server: Server;
let calls: { body: Record<string, unknown>; auth?: string }[] = [];
let reply: (res: ServerResponse) => void;

const answer = (content: string, finish_reason = "stop") => (res: ServerResponse) => {
  res.writeHead(200, { "content-type": "application/json" });
  res.end(JSON.stringify({ choices: [{ finish_reason, message: { role: "assistant", content } }] }));
};
const fail = (status: number) => (res: ServerResponse) => {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify({ type: "error", error: { type: "api_error", message: "no" } }));
};
const MERMAID = '{"tags":[{"tag":"breezy","weight":3},{"tag":"blue","weight":2}]}';

beforeAll(async () => {
  server = createServer((req, res) => {
    let text = "";
    req.on("data", (chunk) => (text += chunk));
    req.on("end", () => {
      calls.push({ body: JSON.parse(text), auth: req.headers.authorization });
      reply(res);
    });
  });
  await new Promise<void>((done) => server.listen(0, "127.0.0.1", done));
});
afterAll(() => { server.closeAllConnections(); server.close(); });

// A fresh copy each time, so the memory, pause and daily count start at zero.
let ai: typeof import("./vibe-ai");
beforeEach(async () => {
  calls = [];
  reply = answer(MERMAID);
  vi.stubEnv("GROQ_API_KEY", "fake-key");
  vi.stubEnv("GROQ_BASE_URL", `http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.resetModules();
  ai = await import("./vibe-ai");
});

it("asks AI about a vibe the list doesn't know, then remembers it", async () => {
  expect(await ai.understandVibe("mermaid")).toEqual({ breezy: 3, blue: 2 });
  expect(await ai.understandVibe("Mermaid")).toEqual({ breezy: 3, blue: 2 });
  expect(calls).toHaveLength(1);
  expect(calls[0].auth).toBe("Bearer fake-key");
  expect(calls[0].body).toMatchObject({ model: ai.MODEL, response_format: { json_schema: { strict: true } } });
});

it("asks once when two shoppers type the same new vibe together", async () => {
  await Promise.all([ai.understandVibe("mermaid"), ai.understandVibe("mermaid")]);
  expect(calls).toHaveLength(1);
});

it("doesn't ask when the list is enough, or there's no key", async () => {
  await ai.understandVibe("old money");
  await ai.understandVibe("Poo from K3G, but for college");
  vi.stubEnv("GROQ_API_KEY", "");
  await ai.understandVibe("mermaid");
  expect(calls).toHaveLength(0);
});

it.each([
  ["the service is down", fail(500)],
  ["the key is wrong", fail(401)],
  ["the limit is reached", fail(429)],
  ["it breaks the format", answer("sure! here you go")],
  ["the answer is cut off", answer("{", "length")],
])("uses the word list when %s, and stops asking for a while", async (_, bad) => {
  reply = bad;
  expect(await ai.understandVibe("Phoebe Bridgers concert")).toEqual(readVibe("concert"));
  await ai.understandVibe("another new one");
  expect(calls).toHaveLength(1);
});

it("gives up on a slow answer", async () => {
  reply = () => {};
  const start = Date.now();
  expect(await ai.understandVibe("mermaid")).toEqual({});
  expect(Date.now() - start).toBeLessThan(7_500);
}, 10_000);

it("drops made-up tags, and uses the list when AI finds nothing", async () => {
  reply = answer('{"tags":[{"tag":"sparkly","weight":3},{"tag":"red","weight":99}]}');
  expect(await ai.understandVibe("zorblax party")).toEqual(readVibe("party"));
});

it("stops at the daily limit", async () => {
  for (let i = 0; i < ai.DAILY_LIMIT + 5; i++) await ai.understandVibe(`new vibe ${i}`);
  expect(calls).toHaveLength(ai.DAILY_LIMIT);
});
