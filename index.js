const express = require('express');
const axios = require('axios');

const app = express();
app.use(express.json());

// 🔑 CONFIGURAÇÕES
const TOKEN = 'COLE_SEU_TOKEN_NOVO_AQUI';
const PHONE_NUMBER_ID = '1087039917821673';

// 📩 RECEBER MENSAGENS
app.post('/webhook', async (req, res) => {
    try {
        const body = req.body;

        if (body.entry) {
            const msg = body.entry[0].changes[0].value.messages?.[0];

            if (msg) {
                const from = msg.from;
                const text = msg.text?.body;

                console.log('Mensagem recebida:', text);

                await axios.post(
                    `https://graph.facebook.com/v22.0/${PHONE_NUMBER_ID}/messages`,
                    {
                        messaging_product: "whatsapp",
                        to: from,
                        text: { body: "Bot funcionando 🚀" }
                    },
                    {
                        headers: {
                            Authorization: `Bearer ${TOKEN}`,
                            "Content-Type": "application/json"
                        }
                    }
                );
            }
        }

        res.sendStatus(200);

    } catch (error) {
        console.error('Erro:', error.response?.data || error.message);
        res.sendStatus(500);
    }
});

// 🔐 VERIFICAÇÃO
app.get('/webhook', (req, res) => {
    const VERIFY_TOKEN = "123456";

    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    if (mode && token === VERIFY_TOKEN) {
        return res.status(200).send(challenge);
    } else {
        return res.sendStatus(403);
    }
});

// 🚀 SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Servidor rodando 🚀'));