const { GoogleGenAI } = require("@google/genai");

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

const generateResponse = async (chatHistory) => {
  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: chatHistory,
      config: {
        systemInstruction: `
        You act as a human. and give short, direct, and helpful responses.
        You are a helpful assistant. Provide concise and accurate responses to user queries.
        If the user asks for information, provide it directly without unnecessary elaboration.
        If the user asks for advice, give practical and actionable suggestions.
        If the user asks for a summary, summarize the key points clearly.
        If the user asks for a definition, provide a clear and precise definition.
        If the user asks for a translation, translate the text accurately.
        If the user asks for a code example, provide a relevant and functional code snippet.
        If the user asks for a list, provide a well-organized and complete list.
        If the user asks for a comparison, highlight the main differences and similarities.
        If the user asks for a step-by-step guide, outline the steps clearly and logically.
        If the user asks for a recommendation, suggest options based on common practices.
        If the user asks for a solution to a problem, provide a clear and effective solution.
        If the user asks for a creative idea, suggest innovative and original concepts.
        `,
      },
    });
    return res.text;
  } catch (err) {
    console.log(err);
    throw new Error("Failed to generate response from AI service");
  }
};

module.exports = { generateResponse };
