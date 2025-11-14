//Possibilita a tipagem das req, res
import { Request, Response } from "express";

import CategoriaEntity from "../entities/categoria";
import CategoriaRepository from "../repositories/categoriaRepository";

interface Icategoria {
    nome?: string;
}

export default class CategoriaController {
    private readonly catRepo = new CategoriaRepository();

    async listar(req: Request, res: Response): Promise<Response> {
        try {
            const lista: CategoriaEntity[] | null = await this.catRepo.listar();
            if (lista?.length === 0) {
                return res
                    .status(404)
                    .json({ msg: "Nenhuma categoria para listar" });
            }
            return res.status(200).json(lista);
        } catch (error) {
            console.log(error);
            return res
                .status(500)
                .json({ msg: "Não foi possivel processar a requisição." });
        }
    }

    async cadastrar(req: Request, res: Response): Promise<Response> {
        try {
            let { nome } = req.body as Icategoria;
            if (!nome || nome.trim().length < 0) {
                return res.status(400).json({ msg: "Informe um nome." });
            }

            let novaCategoria = new CategoriaEntity(0, nome);
            if (!(await this.catRepo.cadastrar(novaCategoria))) {
                throw new Error("Não foi possivel cadastrar a categoria.");
            }
            return res
                .status(200)
                .json({ msg: `Categoria cadastrada: ${nome}` });
        } catch (error) {
            console.log(error);
            return res
                .status(500)
                .json({ msg: "Não foi possivel processar a requisição" });
        }
    }
}
