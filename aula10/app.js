import "dotenv/config";
import express from "express";

import postRoutes from "./src/routes/postRoutes.js";
import itemRoutes from "./src/routes/itemRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

postRoutes(app);
itemRoutes(app);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
