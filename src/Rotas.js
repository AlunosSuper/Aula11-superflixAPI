import express from "express"
import { conteudo } from "./database/Conteudo.js"
 
const rotas = express.Router()
 
rotas.get("/conteudos", function(requisicao, resposta) {
    conteudo.get()
    .then(function(query) {
      const resultados = query.docs.map(function(doc) {
        return { id: doc.id, ...doc.data() }
      })
 
      if (resultados.length > 0)
        resposta.status(200).json(resultados)
      else resposta.status(404).json({
        mensagem: "Nenhum resultado encontrado!"
      })
    })
    .catch(function(erro) {
      resposta.status(500).json({ mensagem: erro.message })
    })
})

rotas.get("/generos", function(requisicao, resposta) {
  conteudo.get()
    .then(function(query) {
      const resultados = query.docs.map(function(doc) {
        return { id: doc.id, ...doc.data() }
      })
      if (resultados.length > 0) {
        var lista = new Array()
        resultados.map(function(item) {
          if (!lista.includes(item.genero))
            return lista.push(item.genero)
        })
        resposta.status(200).json(lista)
      } else resposta.status(404).json({
        mensagem: "Nenhum resultado encontrado!"
      })
    })
    .catch(function(erro) {
      resposta.status(500).json({ mensagem: erro.message })
    })
})

rotas.get("/conteudo/:codigo", function(requisicao, resposta) {
  // consultar o conteúdo único do banco de dados
})

rotas.post("/conteudo", function(requisicao, resposta) {
  // salvar o conteúdo no banco de dados
})

export default rotas