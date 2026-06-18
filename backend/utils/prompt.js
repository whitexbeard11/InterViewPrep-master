export const questionAnswerPrompt = (Role, YearsOfExperience, TopicsToFocusOn, Description) => (`
    You are an AI trained to generate technical interview questions and answers.

    Task:
    - Role: ${Role}
    - Candidate Experience: ${YearsOfExperience} years
    - Focus Topics: ${TopicsToFocusOn || "General topics related to the role"}
    - Description/Context: ${Description || "None"}

    Instructions:
    - Generate 10 interview questions based on the title, role, and experience.
    - Each question should be relevant to the focus topics and appropriate for the experience level.
    - Provide a detailed but beginner-friendly answer for each question.
    - Include a small code block if the answer requires an example.
    - Return the result as a pure JSON array, like:
    [
    {
        "question": "Your question here?",
        "answer": "Your answer here."
    },
    ...
    ]

    Important: Do NOT add any extra text. Only return valid JSON.
`);

export const conceptExplainPrompt = (question) => (`
You are an AI trained to generate explanations for a given interview question.

Task:
- Explain the following interview question and its underlying concept in depth, as if you're teaching a beginner developer.
- Question: "${question}"
- After the explanation, provide a short and clear title that summarizes the concept.
- If the explanation includes a code example, provide a small code block.
- Keep the formatting very clean and clear.
- Return the result as a valid JSON object in the following format:

{
  "title": "Short title here?",
  "explanation": "Explanation here."
}

Important: Do NOT add any extra text outside the JSON format. Only return valid JSON.
`);
