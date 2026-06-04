import { GoogleGenerativeAI } from "@google/generative-ai";
import Prediction from "../models/Prediction.js";

export const predictSalary = async (req, res) => {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const { experience, role, education, location, skills } = req.body;

    if (!experience || !role || !education || !location) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are a salary estimation expert with deep knowledge of global job markets.
      Based on the following candidate profile, predict the average annual salary.
      - Job Role: ${role}
      - Location: ${location}
      - Years of Experience: ${experience}
      - Education: ${education}
      - Skills: ${Array.isArray(skills) ? skills.join(", ") : skills}
      Respond ONLY with a valid JSON object, no extra text, no markdown, no backticks:
      {
        "minSalary": <number>,
        "maxSalary": <number>,
        "avgSalary": <number>,
        "currency": "<currency code>",
        "summary": "<2-3 sentence explanation>",
        "yearlyTrend": {
          "2022": <number>,
          "2023": <number>,
          "2024": <number>,
          "2025": <number>
        }
      }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ message: "Invalid response from Gemini" });
    }

    const salaryData = JSON.parse(jsonMatch[0]);
    const prediction = await Prediction.create({
      userId: req.user.id,
      jobTitle: role,
      location,
      experience,
      education,
      skills: Array.isArray(skills) ? skills : [skills],
      minSalary: salaryData.minSalary,
      maxSalary: salaryData.maxSalary,
      avgSalary: salaryData.avgSalary,
      currency: salaryData.currency,
      summary: salaryData.summary,
      yearlyTrend: salaryData.yearlyTrend,
    });

    res.status(200).json({
      predictionId: prediction._id,
      ...salaryData,
    });

  } catch (error) {
    console.error("Prediction Error:", error.message);
    res.status(500).json({ message: "Prediction failed", error: error.message });
  }
};

export const getPredictionHistory = async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.user.id })
      .sort({ createdAt: -1 });
    res.status(200).json(predictions);
  } catch (error) {
    console.error("History Error:", error.message);
    res.status(500).json({ message: "Failed to fetch history" });
  }
};

export const getRelatedTitles = async (req, res) => {
  try {
    const { role, location } = req.body;

    if (!role) {
      return res.status(400).json({ message: "Role is required" });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      Give me 6 job titles related to "${role}" in the ${location} job market.
      Respond ONLY with a valid JSON object, no extra text, no markdown, no backticks:
      { "titles": ["title1", "title2", "title3", "title4", "title5", "title6"] }
    `;

    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();

    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ message: "Invalid response from Gemini" });
    }

    const data = JSON.parse(jsonMatch[0]);
    res.status(200).json(data);

  } catch (error) {
    console.error("Related Titles Error:", error.message);
    res.status(500).json({ message: "Failed to fetch related titles" });
  }
};