const express = require("express");
const pool = require("./db");
const authRoutes = require("./routes/authRoutes");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();

app.use(express.json());

app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

function validateEmployee(req, res, next) {
  const { name, email, department } = req.body || {};

  if (
    typeof name !== "string" ||
    !name.trim() ||
    typeof email !== "string" ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return res.status(400).json({
      message: "Valid name and email are required"
    });
  }

  if (
    department !== undefined &&
    department !== null &&
    typeof department !== "string"
  ) {
    return res.status(400).json({
      message: "Department must be a string"
    });
  }

  next();
}

function validateId(req, res, next) {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id < 1 || id > 2147483647) {
    return res.status(400).json({
      message: "Invalid employee ID"
    });
  }

  next();
}

/**
 * @openapi
 * /api/employees:
 *   get:
 *     summary: Get employees with pagination
 *     tags: [Employees]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *           maximum: 100
 *     responses:
 *       200:
 *         description: Paginated employee list
 *       400:
 *         description: Invalid pagination
 *   post:
 *     summary: Create employee
 *     tags: [Employees]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EmployeeInput'
 *     responses:
 *       201:
 *         description: Employee created
 *       400:
 *         description: Invalid input
 *       409:
 *         description: Duplicate employee email
 *
 * /api/employees/{id}:
 *   get:
 *     summary: Get employee by ID
 *     tags: [Employees]
 *     parameters:
 *       - $ref: '#/components/parameters/EmployeeId'
 *     responses:
 *       200:
 *         description: Employee found
 *       400:
 *         description: Invalid ID
 *       404:
 *         description: Employee not found
 *   put:
 *     summary: Update employee
 *     tags: [Employees]
 *     parameters:
 *       - $ref: '#/components/parameters/EmployeeId'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/EmployeeInput'
 *     responses:
 *       200:
 *         description: Employee updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Employee not found
 *       409:
 *         description: Duplicate employee email
 *   delete:
 *     summary: Delete employee
 *     tags: [Employees]
 *     parameters:
 *       - $ref: '#/components/parameters/EmployeeId'
 *     responses:
 *       200:
 *         description: Employee deleted
 *       400:
 *         description: Invalid ID
 *       404:
 *         description: Employee not found
 *
 * components:
 *   parameters:
 *     EmployeeId:
 *       name: id
 *       in: path
 *       required: true
 *       schema:
 *         type: integer
 *         minimum: 1
 *   schemas:
 *     EmployeeInput:
 *       type: object
 *       required:
 *         - name
 *         - email
 *       properties:
 *         name:
 *           type: string
 *           example: Rahul Sharma
 *         email:
 *           type: string
 *           format: email
 *           example: rahul@example.com
 *         department:
 *           type: string
 *           nullable: true
 *           example: IT
 */

app.get("/api/employees", async (req, res, next) => {
  const page = Number(req.query.page ?? 1);
  const limit = Number(req.query.limit ?? 10);

  if (
    !Number.isInteger(page) ||
    !Number.isInteger(limit) ||
    page < 1 ||
    limit < 1 ||
    limit > 100 ||
    !Number.isSafeInteger((page - 1) * limit) ||
    (page - 1) * limit > 2147483647
  ) {
    return res.status(400).json({
      message: "Invalid pagination"
    });
  }

  try {
    const offset = (page - 1) * limit;

    const result = await pool.query(
      "SELECT * FROM employees ORDER BY id LIMIT $1 OFFSET $2",
      [limit, offset]
    );

    const count = await pool.query(
      "SELECT COUNT(*) AS total FROM employees"
    );

    const total = Number(count.rows[0].total);

    res.json({
      data: result.rows,
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    });
  } catch (error) {
    next(error);
  }
});

app.get("/api/employees/:id", validateId, async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT * FROM employees WHERE id = $1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

app.post("/api/employees", validateEmployee, async (req, res, next) => {
  const { name, email, department } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO employees (name, email, department) VALUES ($1, $2, $3) RETURNING *",
      [name.trim(), email.trim(), department ?? null]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

app.put(
  "/api/employees/:id",
  validateId,
  validateEmployee,
  async (req, res, next) => {
    const { name, email, department } = req.body;

    try {
      const result = await pool.query(
        "UPDATE employees SET name = $1, email = $2, department = $3 WHERE id = $4 RETURNING *",
        [name.trim(), email.trim(), department ?? null, req.params.id]
      );

      if (result.rows.length === 0) {
        return res.status(404).json({
          message: "Employee not found"
        });
      }

      res.json(result.rows[0]);
    } catch (error) {
      next(error);
    }
  }
);

app.delete("/api/employees/:id", validateId, async (req, res, next) => {
  try {
    const result = await pool.query(
      "DELETE FROM employees WHERE id = $1 RETURNING *",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Employee not found"
      });
    }

    res.json({
      message: "Employee deleted successfully"
    });
  } catch (error) {
    next(error);
  }
});

app.use("/api/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });
});

app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON"
    });
  }

  if (error.code === "23505") {
    return res.status(409).json({
      message: "Employee email already exists"
    });
  }

  console.error(error.message);

  res.status(500).json({
    message: "Internal server error"
  });
});

if (require.main === module) {
  const port = process.env.PORT || 5000;

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

module.exports = app;