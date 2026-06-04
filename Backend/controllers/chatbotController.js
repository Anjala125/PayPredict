import { GoogleGenerativeAI } from "@google/generative-ai";

export const askChatbot = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ message: "Question is required" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are a helpful career advisor AI assistant.
      You only answer questions related to careers, salaries, job hunting, skills, 
      interview tips, resume advice, and professional growth.
      If the question is not related to careers, politely say you can only help with career-related topics.
      
      User question: ${question}
    `;

    const result = await model.generateContent(prompt);
    const answer = result.response.text().trim();

    res.status(200).json({ answer });
  } catch (error) {
    console.error("Chatbot Error:", error.message);
    res.status(500).json({ message: "Chatbot failed", error: error.message });
  }
};