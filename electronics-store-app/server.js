require("dotenv").config();
const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerJsDoc = require("swagger-jsdoc");

const app = express();

const corsOptions = {
  origin: "*"
};

app.use(cors(corsOptions));

const PORT = process.env.NODE_DOCKER_PORT || 8080;
const LOCAL_PORT = process.env.NODE_LOCAL_PORT || 6868;

// Swagger setup (OpenAPI 3.0)
const swaggerOptions = {
  swaggerDefinition: {
    openapi: "3.0.0",
    info: {
      title: "Electronics Store API",
      version: "1.0.0",
      description: "API documentation for Electronics Store (Интернет-магазин электроники)"
    },
    servers: [
      {
        url: `http://localhost:${LOCAL_PORT}`,
        description: "Docker host server"
      },
      {
        url: `http://localhost:${PORT}`,
        description: "Direct Node.js server"
      }
    ]
  },
  apis: ["./app/routes/*.routes.js"]
};

const swaggerDocs = swaggerJsDoc(swaggerOptions);
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocs));
app.get("/api-docs.json", (req, res) => {
  res.json(swaggerDocs);
});

// parse requests of content-type - application/json
app.use(express.json());

// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

const db = require("./app/models");
db.sequelize.sync()
  .then(() => {
    console.log("Synced db.");
  })
  .catch((err) => {
    console.log("Failed to sync db: " + err.message);
  });

// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to electronics-store-app application." });
});

require("./app/routes/productgroup.routes")(app);
require("./app/routes/goods.routes")(app);

// set port, listen for requests
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});
