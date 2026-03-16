const request = require("supertest");
const app = require("../index");

describe("API Tests", () => {

  test("GET / should return server message", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Server is running");
  });

  test("GET /api should return JSON response", async () => {
    const res = await request(app).get("/api");

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe("Hello from backend");
  });

});