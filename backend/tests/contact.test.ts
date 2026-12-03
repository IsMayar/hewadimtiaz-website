import { describe, it, expect, vi } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";
import type { ContactInput } from "../src/modules/contact/contact.schema.js";

const inquiry: ContactInput = {
  name: "Example Person",
  email: "person@example.com",
  service: "Road Construction",
  message: "Please provide information about road construction.",
  website: "",
};

describe("Contact API", () => {
  it("accepts a valid inquiry and calls delivery once", async () => {
    const send = vi.fn(async (_input: ContactInput) => {});
    const result = await request(createApp(send)).post("/api/contact").send(inquiry);
    expect(result.status).toBe(200);
    expect(result.body).toEqual({ success: true });
    expect(send).toHaveBeenCalledExactlyOnceWith(inquiry);
  });

  it.each([
    { email: "invalid" },
    { name: "" },
    { message: "short" },
    { message: "x".repeat(1501) },
    { service: "unknown" },
    { website: "spam.example" },
    { to: "attacker@example.com" },
  ])("rejects invalid or unexpected data", async (change) => {
    const send = vi.fn(async (_input: ContactInput) => {});
    const result = await request(createApp(send)).post("/api/contact").send({ ...inquiry, ...change });
    expect(result.status).toBe(400);
    expect(send).not.toHaveBeenCalled();
  });

  it("rejects non-JSON content", async () => {
    const send = vi.fn(async (_input: ContactInput) => {});
    const result = await request(createApp(send)).post("/api/contact").type("text").send("hello");
    expect(result.status).toBe(415);
    expect(send).not.toHaveBeenCalled();
  });

  it("returns a safe error when delivery fails", async () => {
    const send = vi.fn(async () => { throw new Error("private SMTP detail"); });
    const result = await request(createApp(send)).post("/api/contact").send(inquiry);
    expect(result.status).toBe(503);
    expect(JSON.stringify(result.body)).not.toContain("private SMTP detail");
  });

  it("limits repeated requests", async () => {
    const send = vi.fn(async (_input: ContactInput) => {});
    const app = createApp(send);
    for (let i = 0; i < 5; i++) {
      expect((await request(app).post("/api/contact").send(inquiry)).status).toBe(200);
    }
    expect((await request(app).post("/api/contact").send(inquiry)).status).toBe(429);
    expect(send).toHaveBeenCalledTimes(5);
  });
});
