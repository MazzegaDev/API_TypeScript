import mysql, { Pool, ResultSetHeader } from "mysql2";

export default class DataBase {
    private conexao: Pool;

    constructor() {
        this.conexao = mysql.createPool({
            host: "127.0.0.1",
            database: "produtos",
            user: "root",
        });
    }

    ExecutaComando<T = any>(sql: string, valor?: unknown[]): Promise<T[]> {
        const params = valor ?? [];
        return new Promise<T[]>((resolve, reject) => {
            this.conexao.query(sql, params, (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve(result as T[]);
                }
            });
        });
    }

    ExecutaComandoNonQuery(sql: string, valor?: unknown[]): Promise<boolean> {
        const params = valor ?? [];
        return new Promise<boolean>((resolve, reject) => {
            this.conexao.query(sql, params, (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    const { affectedRows } = result as ResultSetHeader;
                    resolve((affectedRows ?? 0) > 0);
                }
            });
        });
    }

    ExecutaComandoLastInserted(
        sql: string,
        valor?: unknown[]
    ): Promise<number> {
        const params = valor ?? [];
        return new Promise<number>((resolve, reject) => {
            this.conexao.query(sql, params, (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    const { insertId } = result as ResultSetHeader;
                    resolve(insertId ?? 0);
                }
            });
        });
    }
}
