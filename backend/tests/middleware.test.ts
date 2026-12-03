import { describe, expect, it } from "vitest";
import request from "supertest";
import app from "../src/app.js";

describe("API middleware", () => {
  it("returns JSON for unknown endpoints", async () => {
    const response = await request(app).get("/api/unknown");
    expect(response.status).toBe(404);
    expect(response.body).toEqual({ error: "Not found" });
  });

  it("rejects malformed JSON", async () => {
    const response = await request(app)
      .post("/api/unknown")
      .set("Content-Type", "application/json")
      .send("{");
    expect(response.status).toBe(400);
    expect(response.body).toEqual({ error: "Invalid request" });
  });

  it("sets security headers without exposing Express", async () => {
    const response = await request(app).get("/api/health");
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
    expect(response.headers["x-powered-by"]).toBeUndefined();
  });
});
