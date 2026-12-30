const request = require("supertest");

jest.mock("../db", () => ({
  query: jest.fn()
}));

const pool = require("../db");
const app = require("../server");

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Employee API Testing", () => {
  test("GET /api/employees should return paginated data", async () => {
    pool.query
      .mockResolvedValueOnce({
        rows: [
          {
            id: 1,
            name: "Rahul",
            email: "rahul@example.com",
            department: "IT"
          }
        ]
      })
      .mockResolvedValueOnce({
        rows: [{ total: "1" }]
      });

    const response = await request(app)
      .get("/api/employees?page=1&limit=5");

    expect(response.statusCode).toBe(200);
    expect(response.body.page).toBe(1);
    expect(response.body.limit).toBe(5);
    expect(response.body.total).toBe(1);
    expect(response.body.data).toHaveLength(1);
  });

  test("GET should reject invalid pagination", async () => {
    const response = await request(app)
      .get("/api/employees?page=0&limit=5");

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Invalid pagination");
    expect(pool.query).not.toHaveBeenCalled();
  });

  test("POST should reject missing input", async () => {
    const response = await request(app)
      .post("/api/employees")
      .send({
        name: "Rahul"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Valid name and email are required"
    );
    expect(pool.query).not.toHaveBeenCalled();
  });

  test("POST should reject invalid email", async () => {
    const response = await request(app)
      .post("/api/employees")
      .send({
        name: "Rahul",
        email: "wrongemail"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe(
      "Valid name and email are required"
    );
    expect(pool.query).not.toHaveBeenCalled();
  });

  test("GET should reject invalid employee ID", async () => {
    const response = await request(app)
      .get("/api/employees/abc");

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Invalid employee ID");
    expect(pool.query).not.toHaveBeenCalled();
  });

  test("GET should return 404 for missing employee", async () => {
    pool.query.mockResolvedValueOnce({
      rows: []
    });

    const response = await request(app)
      .get("/api/employees/999999");

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Employee not found");
  });

  test("PUT should return 404 for missing employee", async () => {
    pool.query.mockResolvedValueOnce({
      rows: []
    });

    const response = await request(app)
      .put("/api/employees/999999")
      .send({
        name: "Test User",
        email: "test@example.com",
        department: "IT"
      });

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Employee not found");
  });

  test("DELETE should return 404 for missing employee", async () => {
    pool.query.mockResolvedValueOnce({
      rows: []
    });

    const response = await request(app)
      .delete("/api/employees/999999");

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Employee not found");
  });

  test("POST should reject malformed JSON", async () => {
    const response = await request(app)
      .post("/api/employees")
      .set("Content-Type", "application/json")
      .send('{"name":');

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Invalid JSON");
  });

  test("Unknown route should return 404", async () => {
    const response = await request(app)
      .get("/api/unknown");

    expect(response.statusCode).toBe(404);
    expect(response.body.message).toBe("Route not found");
  });
});