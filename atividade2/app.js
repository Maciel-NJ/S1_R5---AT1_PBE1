const express = require('express');
const app = express();
const PORT = 8081;


// vai deixar receber o JSON no body
app.use(express.json());


app.post('/soma', (req, res) => {
  try {
    const { num1, num2, num3 } = req.body;

   
    if (num1 === undefined || num2 === undefined || num3 === undefined) {
      return res.status(400).json({ erro: 'Envie num1, num2 e num3 no corpo da requisição.' });
    }

  
    if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
      return res.status(400).json({ erro: 'Todos os valores devem ser numéricos.' });
    }

    
    const soma = Number(num1) + Number(num2) + Number(num3);

    res.status(200).json({ resultado: soma });
  } catch (error) {
    res.status(500).json({ erro: 'Erro ao processar a requisição.' });
  }
});


// última linha do código
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
