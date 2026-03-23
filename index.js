const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// 这里是对接大模型的接口
app.post('/api/chat', async (req, res) => {
  const userMessage = req.body.message;

  try {
    const result = await axios.post(
      "https://ark.cn-beijing.volces.com/api/v3/chat/completions",
      {
        model: "doubao-pro-128k",
        messages: [
          { role: "user", content: userMessage }
        ]
      },
      {
        headers: {
          "Authorization": "Bearer 93727399-36d9-412b-90f0-08ccfe3afc37",
          "Content-Type": "application/json"
        }
      }
    );

    const reply = result.data.choices[0].message.content;
    res.json({ reply });

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: "请求失败" });
  }
});

// 启动后端服务
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`后端服务已启动：http://localhost:${PORT}`);
});