import type { RowDataPacket } from "mysql2";
import DataBase from "../db/database";
import CategoriaEntity from "../entities/categoria";

/*
    Defimos para o TypeScript exatamento os campos que vem
    quando executamos um select
*/
// CategoriaRow é tudo que existe em um RowDataPacket
// Mais essas propriedades adicionais
/*
    Quando temos um Select no banco, precisamos tipar o generic
    Quando temos um Insert, update e delete nao precisamos
*/
type CategoriaRow = RowDataPacket & {
    cat_id: number;
    cat_nome: string;
};

export default class CategoriaRepository {
    /*
        banco é um atributo que será apenas utilizado nessa classe
        banco é um atributo de apenas leitura
    */
    private readonly banco;
    constructor() {
        this.banco = new DataBase();
    }   

    async listar(): Promise<CategoriaEntity[] | null> {
        const sql: string = "select * from tb_categoria";

        //O banco vai retornar um Array de CategoriaRow
        /*
            ExecutaComando = função generica que retorna um array de T
            Ao chamar Executa comando estamos especificando que ele vai retornar um array de CategoriaRow (T = CategoriaRow)
            
            
            O método ExecutaComando é genérico. Quando eu passo <CategoriaRow>, 
            estou dizendo que o retorno deve ser um array de objetos do tipo CategoriaRow.
        */
        const rows: CategoriaRow[] = await this.banco.ExecutaComando<CategoriaRow>(sql);

        /* 
            Como o banco retorna um dado bruto e queremos estruturar esse dado em entidade
            Precissamos armazer um Array de Entidades estruturadas
        */
       
        //Variavel para armazenar as entidades estruturadas
        let categoria: CategoriaEntity[] = [];

        for (const row of rows) {
            categoria.push(this.toMAP(row));
        }

        return categoria;
    }

    async cadastrar(novaCategoria: CategoriaEntity): Promise<boolean>{
        const sql = "insert into tb_categoria (cat_nome) values (?)";
        const values =[
            novaCategoria.cat_nome
        ];

        const result = await this.banco.ExecutaComandoNonQuery(sql, values);
        return result;
    }

    private toMAP(row: CategoriaRow): CategoriaEntity {
        //Estruturando o dado bruto do banco
        const categoria = new CategoriaEntity(row.cat_id, row.cat_nome);
        return categoria;
    }
}
