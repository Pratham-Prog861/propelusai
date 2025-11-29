import { GoogleGenAI } from "@google/genai";

// Helper to extract the topic from the constructed prompt
// Matches patterns like 'Topic: "My Topic"' or 'about: "My Topic"'
const extractTopic = (prompt: string): string => {
  const patterns = [
    /Topic:\s*"([^"]+)"/i,
    /about:\s*"([^"]+)"/i,
    /Service:\s*"([^"]+)"/i
  ];

  for (const pattern of patterns) {
    const match = prompt.match(pattern);
    if (match && match[1]) {
      // Capitalize first letter for better formatting
      return match[1].charAt(0).toUpperCase() + match[1].slice(1);
    }
  }
  return "Innovation"; // Default fallback topic
};

// Simulated responses to ensure the demo is always interactive and RELEVANT
const getFallbackContent = (prompt: string): string => {
  const topic = extractTopic(prompt);

  if (prompt.includes("LinkedIn")) {
    const hashtags = `#${topic.replace(/\s+/g, '')} #Innovation #Growth`;
    return `🚀 **Exciting News: Revolutionizing ${topic}!**

We are thrilled to announce our latest initiative focused on **${topic}**. In today's fast-paced market, staying ahead means embracing change and driving value where it matters most.

Here's why focusing on ${topic} is a game-changer right now:
1️⃣ **Impact:** It completely transforms the customer experience.
2️⃣ **Efficiency:** Streamlining workflows to save valuable time.
3️⃣ **Scalability:** Opening new doors for sustainable growth.

"The best way to predict the future is to create it."

Are you ready to level up your strategy with ${topic}? Let's discuss in the comments! 👇

${hashtags}`;
  }
  
  if (prompt.includes("Landing Page")) {
    return `**Headline:**
Master ${topic} with Unmatched Precision

**Subheadline:**
Don't settle for average results. Our intelligent platform empowers you to leverage ${topic} to drive real revenue, automate your workflows, and scale your impact—all without the headache.

**Primary CTA:**
Get Started with ${topic} Today`;
  }
  
  if (prompt.includes("email")) {
    return `Subject: Quick question about your ${topic} strategy

Hi [Name],

I've been following [Company Name]'s trajectory and noticed you're making big moves in the ${topic} space.

We recently helped a partner in your industry streamline their approach to ${topic}, resulting in a 40% increase in efficiency within the first quarter.

I have a few specific ideas on how this could work for your team. Do you have 10 minutes this Thursday for a quick breakdown?

Best,
[Your Name]`;
  }

  return `Here is a generated response regarding "${topic}". 

In a live production environment with a configured API key, this would be powered by Google's Gemini 2.5 Flash model, providing real-time, deep insights tailored specifically to your business data.

For now, this simulation demonstrates how the AI structures its output to solve your specific problem instantly!`;
};

export const generateAIContent = async (prompt: string): Promise<string> => {
  try {
    // Check if API key exists. If not, throw immediately to trigger smart fallback.
    if (!process.env.API_KEY) {
        throw new Error("API Key is missing.");
    }

    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        maxOutputTokens: 500,
        temperature: 0.7,
      }
    });

    if (response.text) {
      return response.text;
    }
    
    throw new Error("Empty response from AI model");

  } catch (error) {
    console.warn("Demo Mode Active: Generating smart simulated content.", error);
    return getFallbackContent(prompt);
  }
};