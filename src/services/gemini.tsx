import axios from "axios";

const API_KEY = "AIzaSyBWPCq71UF2GirSWqck0Z6x7uRFsFeSsY0"; // demo thôi, sau nên đưa backend
const API_URL =
  "https://generativelanguage.googleapis.com/v1/models/gemini-1.5-flash:generateContent";

export async function sendToGemini(message: string): Promise<string> {
  const res = await axios.post(
    `${API_URL}?key=${API_KEY}`,
    {
      contents: [
        {
          role: "user",
          parts: [{ text: message }],
        },
      ],
    }
  );

  return res.data.candidates[0].content.parts[0].text;
}


















