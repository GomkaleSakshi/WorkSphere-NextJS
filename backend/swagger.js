const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "WorkSphere API",
      version: "1.0.0",
      description: "Employee and Authentication API Documentation"
    },
    servers: [
      {
        url: "http://localhost:5000"
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT"
        }
      }
    }
  },
  apis: [
    "./server.js",
    "./routes/authRoutes.js"
  ]
};

module.exports = swaggerJsdoc(options);