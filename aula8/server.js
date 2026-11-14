
import path from "node:path";
import { fileURLToPath } from "node:url";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import conectarAoBanco from "../aula9/src/config/dbcongig.js";

import itemRoutes from "../aula10/src/routes/itemRoutes.js";
import postRoutes from "../aula10/src/routes/postRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({
    path: path.resolve(__dirname, "../aula9/.env")
});

const corsOptions = {
    origin: "*",
    methods: ["POST", "PUT", "DELETE", "GET"],
    optionsSuccessStatus: 200
};

const app = express();

app.use(cors(corsOptions));
app.use(express.json());

app.use(express.static(__dirname));

app.use(
    "/uploads",
    express.static(path.resolve(__dirname, "../aula10/uploads"))
);

// Rotas do UniFlix
itemRoutes(app);

// Rotas do Instagram
postRoutes(app);

async function iniciarServidor() {
    try {
        await conectarAoBanco(process.env.STRING_CONEXAO);

        app.listen(3000, () => {
            console.log("Servidor rodando em http://localhost:3000");
            console.log("UniFlix: http://localhost:3000/itens");
            console.log("Instagram: http://localhost:3000/posts");
        });
    } catch (erro) {
        console.error("Erro ao iniciar o servidor:", erro);
        process.exit(1);
    }
}

iniciarServidor();
