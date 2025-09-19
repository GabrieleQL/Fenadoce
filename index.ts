import express from 'express'
const app = express()
const port = 3000

import candidatasRoutes from "./routes/candidatas.js"
import clientesRoutes from "./routes/clientes.js"

app.use(express.json())  // middleware para aceitar dados no formato JSON

app.use("/candidatas", candidatasRoutes)
app.use("/clientes", clientesRoutes)

app.get('/', (req, res) => {
  res.send('API: Cadastro de Candidatas, Clientes e Votos')
})

app.listen(port, () => {
  console.log(`Servidor rodando na porta: ${port}`)
})
