import { Question } from "../models/Question.model.js";
import Groq from "groq-sdk";
import { conceptExplainPrompt } from "../utils/prompt.js";
import { jsonrepair } from "jsonrepair";

export const getDetailedAnswer = async (req, res) => {

    const groq = new Groq({
        apiKey: process.env.GROQ_API_KEY,
    });

    const questionId = req.params.id;

    try {
        if (!questionId) {
            return res.status(400).json({ error: "Question ID is required." });
        }

        const question = await Question.findById(questionId);

        if (!question) {
            return res.status(404).json({ error: "Question not found." });
        }

        // Generating detailed answer using AI
        const prompt = conceptExplainPrompt(question.question);

        const response = await groq.chat.completions.create({
            model: "llama-3.3-70b-versatile",
            messages: [
                {
                    role: "user",
                    content: prompt,
                },
            ],
            response_format: { type: "json_object" },
        });

        let rawText = response.choices[0].message.content;

        // Clean up the response text to ensure it's valid JSON
        const cleanedText = rawText
            .replace(/^```json\s*/, "")
            .replace(/```$/, "")
            .trim();

        const repairedJSON = jsonrepair(cleanedText);
        const data = JSON.parse(repairedJSON);

        res.status(200).json({
            title: data.title,
            explanation: data.explanation
        });

    } catch (error) {
        console.error("Error in getDetailedAnswer:", error);
        res.status(500).json({ error: "Internal server error" });
    }
}