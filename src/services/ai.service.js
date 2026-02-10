const axios = require("axios");
const { GEMINI_API_KEY } = require("../config/env");

exports.askAI = async (question) => {
  try {
    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            role: "user",
            parts: [{ text: question }]
          }
        ]
      },
      {
        headers: {
          "Content-Type": "application/json"
        }
      }
    );

    const answer =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!answer) {
      throw new Error("Empty AI response");
    }

    return answer.trim().split(/\s+/)[0];

  } catch (err) {
    console.error("GEMINI ERROR:", err.response?.data || err.message);
    throw {
      status: 500,
      message: "AI service failed"
    };
  }
};
