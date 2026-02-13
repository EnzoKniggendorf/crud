//Importar o express
import express from 'express'
import routes from '../routes.js'

//Criar uma instância para esse projeto
const app = express()

//Indicar para o express ler body com json, quando houver uma requisição
app.use(express.json())

//Usar o router
app.use(routes)

export default app
