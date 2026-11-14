
import express from "express";
import multer from "multer";
import path from "node:path";
import { fileURLToPath } from "node:url";

import {
    listarPosts,
    postarNovoPost,
    uploadImagem
} from "../controllers/postControllers.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pastaUploads = path.resolve(__dirname, "../../uploads");

const upload = multer({
    dest: pastaUploads
});

const routes = (app) => {
    app.get("/posts", listarPosts);
    app.post("/posts", postarNovoPost);
    app.post("/upload", upload.single("imagem"), uploadImagem);
};

export default routes;
