import Groq from "groq-sdk";
import { questionAnswerPrompt } from "../utils/prompt.js";
import { Session } from "../models/Session.model.js";
import { jsonrepair } from "jsonrepair";
import { Question } from "../models/Question.model.js";

export const generateInterviewQuestions = async (req, res) => {

  const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY,
  });

  console.log("AI initialized with API key:", process.env.GROQ_API_KEY);

  try {
    const { Role, YearsOfExperience, TopicsToFocusOn, Description } = req.body;

    if (!Role || !YearsOfExperience) {
      return res
        .status(400)
        .json({ error: "Role and Years of Experience are required." });
    }

    const prompt = questionAnswerPrompt(
      Role,
      YearsOfExperience,
      TopicsToFocusOn,
      Description
    );

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
    });

    const rawText = response.choices[0].message.content;

    const cleanedText = rawText
      .replace(/^```json\s*/, "")
      .replace(/```$/, "")
      .trim();

    const data = JSON.parse(cleanedText);

    const session = await Session.create({
      user: req.id,
      Role: Role,
      YearsOfExperience: YearsOfExperience,
      TopicsToFocusOn: TopicsToFocusOn,
      Description: Description,
    });

    const questionsArray = data.map(async (item) => {
      const question = await Question.create({
        session: session._id,
        question: item.question,
        answer: item.answer,
      });

      return question._id;
    });

    const questionIds = await Promise.all(questionsArray);

    session.questions = questionIds;
    await session.save();

    res.status(200).json({
      data: data,
      sessionId: session._id,
      questions: questionIds,
    });

  } catch (error) {
    console.error("Error generating interview questions:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
};