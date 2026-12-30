/** @jest-environment node */
import { createApp } from "../app.js";

let server;
let logged;

const start = async (options) => {
  server = createApp({ allowedOrigins: ["https://shop.test"], ...options }).listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
};

const post = (body, headers = {}) =>
  fetch(`http://localhost:${server.address().port}/api/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

const hello = { messages: [{ role: "user", text: "Pizza?" }] };
const answer = (value) => jest.fn().mockResolvedValue(JSON.stringify(value));

beforeEach(() => {
  logged = jest.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(async () => {
  logged.mockRestore();
  await new Promise((resolve) => server.close(resolve));
});

it("returns the reply and drops dishes that are not on the menu", async () => {
  const generate = answer({ reply: "Try this.", dishes: ["101-1", "999-9", "101-1"] });
  await start({ generate });
  const response = await post({ ...hello, cart: [{ ref: "101-2", quantity: 2 }] });

  expect(response.status).toBe(200);
  expect(await response.json()).toEqual({ reply: "Try this.", dishes: ["101-1"] });
  expect(generate.mock.calls[0][0]).toContain("2 x Farmhouse Pizza");
  expect(generate.mock.calls[0][0]).toContain("Pizza?");
});

it.each([
  ["no messages", {}],
  ["bad JSON", "{"],
  ["a long message", { messages: [{ role: "user", text: "a".repeat(501) }] }],
  ["an unknown role", { messages: [{ role: "system", text: "hi" }] }],
  ["no question", { messages: [{ role: "assistant", text: "hi" }] }],
])("rejects %s without calling Gemini", async (_, body) => {
  const generate = answer({});
  await start({ generate });
  expect((await post(body)).status).toBe(400);
  expect(generate).not.toHaveBeenCalled();
});

it("hides Gemini error details from the browser", async () => {
  await start({ generate: jest.fn().mockRejectedValue(new Error("key abc123")) });
  const response = await post(hello);
  expect(response.status).toBe(502);
  expect(await response.text()).not.toContain("abc123");
});

it("handles a reply that is not JSON", async () => {
  await start({ generate: jest.fn().mockResolvedValue("sorry") });
  expect((await post(hello)).status).toBe(502);
});

it("says so when no API key is set", async () => {
  await start({ generate: null });
  expect((await post(hello)).status).toBe(503);
});

it("limits each visitor per minute and everyone per day", async () => {
  const generate = answer({ reply: "Hi", dishes: [] });
  await start({ generate, perMinute: 3, perDay: 2 });
  const statuses = [];
  for (let i = 0; i < 4; i += 1) statuses.push((await post(hello)).status);
  expect(statuses).toEqual([200, 200, 429, 429]);
  expect(generate).toHaveBeenCalledTimes(2);
});

it("only allows listed sites", async () => {
  await start({ generate: answer({ reply: "Hi", dishes: [] }) });
  const allowed = await post(hello, { Origin: "https://shop.test" });
  const other = await post(hello, { Origin: "https://evil.test" });
  expect(allowed.headers.get("access-control-allow-origin")).toBe("https://shop.test");
  expect(other.headers.get("access-control-allow-origin")).toBeNull();
});
