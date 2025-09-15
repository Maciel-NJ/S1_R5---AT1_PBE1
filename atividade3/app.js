const express = require('express');
const app = express();
const PORT = 8081;


// vai deixar receber o JSON no body
app.use(express.json());



// exemplo de teste de usuário e senha fixos 
const usuarioEsperado = 'admin';
const senhaEsperada = '123456';


app.post('/login', (req, res) => {
  try {
    const { usuario, senha } = req.body;

    
    if (!usuario || !senha) {
      return res.status(400).json({ erro: 'Informe usuário e senha.' });
    }

    
    if (usuario === usuarioEsperado && senha === senhaEsperada) {
      return res.status(200).json({ mensagem: `Login bem-sucedido! Bem-vindo, ${usuario}.` });
    } else {
      return res.status(401).json({ erro: `Usuário ou senha incorretos para o usuário: ${usuario}` });
    }
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao processar a requisição.' });
  }
});


// última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});