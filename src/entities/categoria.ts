import Base from "./base";

export default class CategoriaEntity extends Base {
    public cat_id: number;
    public cat_nome: string;

    constructor(cat_id: number, cat_nome: string) {
        super();
        this.cat_id = cat_id;
        this.cat_nome = cat_nome;
    }
}
