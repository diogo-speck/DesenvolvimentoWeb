
import express from "express";

import {
    listarPosts,
    buscarPostPorId,
    buscarPostsPorAno,
    buscarPostsPorIntervalo,
    buscarPostsPorGenero,
    postarNovoPost
} from "../controllers/postControllers.js";

const routes = (app) => {
    app.use(express.json());

    app.get("/itens", listarPosts);
    app.get("/itens/ano/:ano", buscarPostsPorAno);
    app.get("/itens/intervalo/:inicio/:fim", buscarPostsPorIntervalo);
    app.get("/itens/genero/:genero", buscarPostsPorGenero);
    app.get("/itens/:id", buscarPostPorId);

    app.post("/itens", postarNovoPost);
};

export default routes;
