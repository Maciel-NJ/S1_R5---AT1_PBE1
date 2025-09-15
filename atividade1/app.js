const express = require('express');
const app = express();
const PORT = 8081;

// vai deixar receber o JSON no body
app.use(express.json());


app.post('/mensagem', (req, res) => {
  try {
    const { nome, idade, timeFavorito } = req.body;

    if (!nome || !idade || !timeFavorito) {
      return res.status(400).json({ erro: 'Informe nome, idade e timeFavorito' });
    }

    const mensagem = `Olá, ${nome}! Você tem ${idade} anos e torce para o ${timeFavorito}!`;
    res.status(200).json({ mensagem });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao processar a requisição' });
  }
});

// última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
