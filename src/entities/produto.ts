import Base from "./base";
import CategoriaEntity from "./categoria";

export default class ProdutoEntity extends Base {
    public prod_id: number;
    public prod_nome: string;
    public prod_prec: number;

    public cat_id: CategoriaEntity;

    constructor(
        prod_id: number,
        prod_nome: string,
        prod_preco: number,
        cat_id: CategoriaEntity
    ) {
        super();
        this.prod_id = prod_id;
        this.prod_nome = prod_nome;
        this.prod_prec = prod_preco;
        this.cat_id = cat_id;
    }
}
