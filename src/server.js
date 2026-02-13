import app from './app.js'

//Porta do Servidor
const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
        console.log(`Servidor rodando no endereço http://localhost:${PORT}`)
})
