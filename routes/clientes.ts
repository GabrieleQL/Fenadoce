import { Router } from "express"
import { PrismaClient, Escolaridades } from "@prisma/client"
import { z } from "zod" //npm i zod (no cmd)

const router = Router()
const prisma = new PrismaClient()

const clienteSchema = z.object({
  nome: z.string().min(10, {message: "Nome deve possuir, no mínimo, 10 caracteres"}),
  cpf: z.string({message: "CPF deve conter 11 caracteres"}),
  email: z.email({message: "Endereço de E-mail inválido"}),
  cidade: z.string()
})

router.get('/', async (req, res) => {
  try {
    const clientes = await prisma.cliente.findMany()// 'clientes' é a variável, e 'cliente' é a model
    res.status(200).json(clientes)
  } catch (error) {
    console.log(error)
    res.status(500).json({ erro: 'Erro no Servidor...' })
  }
})

router.post("/", async (req, res) => {
  const result = clienteSchema.safeParse(req.body)
  if (!result.success) {
    res.status(400).json({ erro: result.error.issues })
    return
  }

  const { nome, cpf, email, cidade } = result.data // recupera os valores através da variável 'result'

  try {
    const cliente = await prisma.cliente.create({
      data: { nome, cpf, email, cidade }
    })
    res.status(201).json(cliente)
  } catch (error) {
    console.log(error)
    res.status(500).json({ erro: 'Erro ao cadastrar o cliente' })
  }
})

router.put("/:id", async (req, res) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) {
    res.status(400).json({ erro: 'Código inválido' })
    return
  }

  const result = clienteSchema.safeParse(req.body)
  if (!result.success) {
    res.status(400).json({ erro: result.error.issues })
    return
  }

  const { nome, cpf, email, cidade } = result.data // recupera os valores através da variável 'result'


  try {
    const cliente = await prisma.cliente.update({
      where: { id },
      data: { nome, cpf, email, cidade }
    })
    res.status(200).json(cliente)
  } catch (error: any) {
    if (error.code === 'P2025') {
      res.status(404).json({ erro: 'Cliente não encontrado' })
      return
    }
    console.log(error)
    res.status(500).json({ erro: 'Erro ao alterar o cliente' })
  }
})

router.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  if (Number.isNaN(id)) {
    res.status(400).json({ erro: 'Código inválido' })
    return
  }

  try {
    await prisma.cliente.delete({
      where: { id }
    })
    res.status(204).send()
  } catch (error: any) {
    if (error.code === 'P2025') {
      res.status(404).json({ erro: 'Cliente não cadastrado' })
      return
    }
    console.log(error)
    res.status(500).json({ erro: 'Erro ao excluir o cliente' })
  }
})

export default router