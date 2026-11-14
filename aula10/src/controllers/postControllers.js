
import {
    getTodosPosts,
    getPostPorId,
    getPostsPorAno,
    getPostsPorIntervalo,
    getPostsPorGenero,
    criarPost
} from "../models/postModels.js";

// Listar todos os itens
export async function listarPosts(req, res) {
    try {
        const posts = await getTodosPosts();
        res.status(200).json(posts);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Falha ao listar itens." });
    }
}

// Buscar por ID
export async function buscarPostPorId(req, res) {
    try {
        const post = await getPostPorId(req.params.id);

        if (!post) {
            return res.status(404).json({
                erro: "Item não encontrado."
            });
        }

        res.status(200).json(post);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Falha ao buscar item." });
    }
}

// Buscar por ano
export async function buscarPostsPorAno(req, res) {
    try {
        const posts = await getPostsPorAno(req.params.ano);
        res.status(200).json(posts);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: "Falha ao buscar por ano." });
    }
}

// Buscar por intervalo de anos
export async function buscarPostsPorIntervalo(req, res) {
    try {
        const { inicio, fim } = req.params;

        if (Number(inicio) > Number(fim)) {
            return res.status(400).json({
                erro: "O ano inicial não pode ser maior que o ano final."
            });
        }

        const posts = await getPostsPorIntervalo(inicio, fim);
        res.status(200).json(posts);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Falha ao buscar intervalo."
        });
    }
}

// Buscar por gênero
export async function buscarPostsPorGenero(req, res) {
    try {
        const posts = await getPostsPorGenero(req.params.genero);
        res.status(200).json(posts);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Falha ao buscar por gênero."
        });
    }
}

// Cadastrar novo item
export async function postarNovoPost(req, res) {
    try {
        const novoPost = req.body;
        const resultado = await criarPost(novoPost);

        res.status(201).json({
            mensagem: "Item cadastrado com sucesso!",
            idMongo: resultado.insertedId
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({
            erro: "Falha ao cadastrar item."
        });
    }
}
