import { Request, Response, Router } from "express";
import CategoriaController from "../controller/categoriaController";

const router = Router();
const ctrl = new CategoriaController();

router.get("/", (req: Request, res: Response) => {

    ctrl.listar(req, res);
})

router.post("/", (req: Request, res: Response) => {

    ctrl.cadastrar(req, res);
})

export default router;