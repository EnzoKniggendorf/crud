import {consulta} from "../database/conexao.js"

class SelecaoRepository{
    //CRUD
    create(selecao) {
        const sql = 'INSERT INTO  seleçoes SET ?;'
        return consulta(sql, selecao, 'Não foi possível cadastrar')
    }
    findAll() {
        const sql = 'SELECT * FROM seleçoes'
        return consulta(sql, 'Não foi possível cadastrar')
    }
    findById (id) {
        const sql = 'SELECT * FROM seleçoes WHERE id = ?'
        return consulta(sql, id,  'Não foi possível localizar')
    }
    update (selecao,id) {
        const sql = 'UPDATE seleçoes SET ? WHERE id = ?'
        return consulta(sql, [selecao, id],  'Não foi possível atualizar')
    }
    delete (id) {
        const sql = 'DELETE FROM seleçoes WHERE id = ?'
        return consulta(sql, id,  'Não foi possível apagar')
    }
}


export default new SelecaoRepository()