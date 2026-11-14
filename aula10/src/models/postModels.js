
import { ObjectId } from "mongodb";
import conectarAoBanco from "../../../aula9/src/config/dbcongig.js";

async function getDb() {
    const conexao = await conectarAoBanco(process.env.STRING_CONEXAO);
    return conexao.db("banco");
}

export async function getTodosPosts() {
    const db = await getDb();
    return db.collection("db").find().toArray();
}

export async function getPostPorId(id) {
    const db = await getDb();
    return db.collection("db").findOne({ id: Number(id) });
}

export async function getPostsPorAno(ano) {
    const db = await getDb();
    return db.collection("db").find({ ano: Number(ano) }).toArray();
}

export async function getPostsPorIntervalo(inicio, fim) {
    const db = await getDb();

    return db.collection("db").find({
        ano: {
            $gte: Number(inicio),
            $lte: Number(fim)
        }
    }).toArray();
}

export async function getPostsPorGenero(genero) {
    const db = await getDb();

    return db.collection("db").find({
        genero: {
            $regex: genero.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            $options: "i"
        }
    }).toArray();
}


export async function criarPost(novoPost) {
    const db = await getDb();
    return db.collection("db").insertOne(novoPost);
}
