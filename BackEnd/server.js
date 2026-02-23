const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// We'll use Hugging Face since the direct Mistral and Google keys in .env were unauthorized in our tests.
const hfToken = process.env.HUGGINGFACEHUB_API_TOKEN;

app.post('/api/chat', async (req, res) => {
    try {
        const { message, mode } = req.body;
        console.log('Received request:', { message, mode });

        let systemPrompt = "You are Orion, an educational assistant. ";
        if (mode === "Education") {
            systemPrompt += "Your goal is to teach the user concepts step-by-step, provide examples, and ensure they understand. Be encouraging and pedagogical.";
        } else {
            systemPrompt += "Help the user with their general queries concisely and accurately.";
        }

        console.log('Calling Hugging Face Mistral Inference API...');
        const hfResponse = await fetch('https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.3', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${hfToken}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                inputs: `<s>[INST] ${systemPrompt}\n\nUser: ${message} [/INST]`,
                parameters: { max_new_tokens: 1000 }
            })
        });

        const data = await hfResponse.json();

        if (!hfResponse.ok) {
            console.error('Inference API Error:', data);
            return res.status(500).json({ error: 'Inference API Error', details: data });
        }

        let botResponse = '';
        // Handle different response formats from Hugging Face
        if (Array.isArray(data) && data[0].generated_text) {
            botResponse = data[0].generated_text.split('[/INST]').pop().trim();
        } else if (data.generated_text) {
            botResponse = data.generated_text.split('[/INST]').pop().trim();
        } else {
            console.error('Unexpected response format:', data);
            return res.status(500).json({ error: 'Unexpected response format from AI' });
        }

        console.log('API success!');
        res.json({ response: botResponse });
    } catch (error) {
        console.error('Full Error details:', error);
        res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
