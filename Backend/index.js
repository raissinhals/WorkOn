import express from 'express';
import cors from 'cors';
import fetch from 'node-fetch';
import 'dotenv/config';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/chat', async (req, res) => {
  console.log('CHEGOU REQUISIÇÃO NO /chat', req.body);

  const { message } = req.body;

  try {
    const response = await fetch(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'meta-llama/llama-3-8b-instruct:free',
          messages: [
            {
              role: 'user',
              content: message,
            },
          ],
          temperature: 0.7,
        }),
      }
    );

    const data = await response.json();

    console.log('RESPOSTA DA API:', JSON.stringify(data, null, 2));

    let reply = 'Não consegui responder agora.';

    if (data?.choices?.[0]?.message?.content) {
      reply = data.choices[0].message.content.trim();
    } else if (data?.error) {
      reply = 'A IA está ocupada no momento, tente novamente.';
    }

    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao gerar resposta' });
  }
});

app.listen(3000, () => {
  console.log('Backend rodando em http://localhost:3000');
});
