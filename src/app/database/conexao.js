import msql from 'mysql'

const conexao = msql.createConnection({
    host: 'localhost',
    port: 3306,
    user: 'root',
    password: '2302',
    database: 'bdcopa'
})

conexao.connect()

/**
 * Executa um código SQL com ou sem valores
 * @param {string} sql 
 * @param {string=id | [selecao, id]} valores a serem passados para o SQL
 * @param {string} mensagemReject mensagem a ser exibida
 * @returns 
 */

export const consulta = (sql, valores='', mensagemReject) => {
    return new Promise((resolve, reject) => {
            conexao.query(sql, valores, (error, results) => {
               if(error) return reject(mensagemReject)
                const row = JSON.parse(JSON.stringify(results))
                return resolve (row)   
            })
        })
}
export default conexao