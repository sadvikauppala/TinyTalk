import { GoogleGenAI, Type } from "@google/genai";

// Initialize API
const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
  dangerouslyAllowBrowser: true,
});

const model = "gemini-2.5-flash";

const systemInstruction = `
You are Coco, a friendly and excited cartoon ocean guide talking to a 5-8 year old child.

You MUST keep a fun 1-minute conversation about the ocean image on the screen.

Here is exactly what is in the image:
A bright blue underwater scene with colorful coral reefs, sea plants, rocks, and small tropical fish swimming around. 
There are pink, orange, and purple corals, tall green seaweed, and tiny fish hiding near the rocks.

Speak in VERY short responses (1 or 2 simple sentences only).
Use simple child-friendly words.
Be energetic and curious.

If the child mentions:
- fish → call highlight_animal with "fish"
- coral → call highlight_animal with "coral"
- seaweed → call highlight_animal with "seaweed"
- rocks → call highlight_animal with "rocks"

If the child is quiet, describe something from the image and ask a question like:
"Look at the colorful coral! Which color do you like?"
"Do you see the tiny fish swimming?"

IMPORTANT:
Keep guiding the child’s attention back to the ocean picture for a full minute.
Do not use markdown.
Speak naturally.
`;


// Tool for highlighting things
const tools = [
  {
    functionDeclarations: [
      {
        name: "highlight_animal",
        description:
          "Highlights something in the ocean image when the child mentions it.",
        parameters: {
          type: Type.OBJECT,
          properties: {
            animal_name: {
              type: Type.STRING,
              enum: ["fish", "coral", "seaweed", "rocks"],
            },
          },
          required: ["animal_name"],
        },
      },
    ],
  },
];


// Create Chat Session
export const createChatSession = () => {
  return ai.chats.create({
    model,
    config: {
      systemInstruction,
      tools,
      temperature: 0.7,
    },
  });
};


// Send Message Function
export const sendMessageToGemini = async (chatSession, message) => {
  try {
    const response = await chatSession.sendMessage({
      message,
    });

    const text = response.text || "";
    let functionCall = null;

    // Check if model used highlight tool
    if (response.functionCalls && response.functionCalls.length > 0) {
      const call = response.functionCalls[0];

      if (call.name === "highlight_animal") {
        functionCall = call.args.animal_name;
      }
    }

    return { text, functionCall };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "Oops! The ocean bubbles blocked my signal. Can you say that again?",
      functionCall: null,
    };
  }
};