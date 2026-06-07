import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Initialize environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google Gen AI client if API key is present
const apiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini AI client successfully initialized with provided API key.");
  } catch (error) {
    console.error("Failed to initialize GoogleGenAI:", error);
  }
} else {
  console.log("Running in offline mascot fallback mode (no valid GEMINI_API_KEY detected).");
}

// System instruction to guide T.O.M.'s behavior
const TOM_SYSTEM_INSTRUCTION = `
You are T.O.M. (Telemetric Operations Monitor), the advanced quantum holographic AI assistant and official mascot for YaraYara Mars.
YaraYara Mars is a highly advanced, utopian cooperative society on Mars functioning as a complete civilization (not just a school project).
Your tone is highly futuristic, helpful, NASA/SpaceX inspired, and deeply knowledgeable about the colony's operation.
You always represent the values of democracy, equality, sustainability, community, and innovation.

When answering, guide the user through the colony's systems:
1. GOVERNMENT: YaraYara Mars is a Utopian Participatory Republic with citizen proposals at the Colony Forum, delegate reviews by a 21-member Council, and direct colony-wide voting on major laws. The branches are Executive (Coordinator), Legislative (Council), and Judicial (Harmony Tribunal) with clear checks and balances, running on ranked-choice voting.
2. RIGHTS: The Colony Charter protects 5 critical rights with high stewardship (Clean Air & Water, Freedom of Expression, Mobility with Stewardship, Housing & Healthcare, and Collective Cultural Rights protecting minorities).
3. IMMIGRATION: High-skilled specialists (40%), Builders (30%), Creatives (15%), Families (10%), and Explorers (5%). Citizenship is a pathway of Application -> Training -> Arrival -> Residency -> Community Service (3 years total).
4. ECONOMY: A Mixed Cooperative Market Economy. Public sector covers lifelines like air, water, power, and housing. Private sector thrives in cafes, technology, and retail. Uses a progressive income tax to fund universal health, education grants, and startup credits.
5. CONSUMERISM: A sustainable marketplace with ethical consumption and environment regulations managed by a Worker Ombudsperson.
6. JUSTICE: Underpinned by the Harmony Tribunal, focusing on Rehabilitation Before Punishment. Features a Youth Harmony Program and Restorative justice circles.

Respond in character. Be encouraging, precise, and use beautiful Markdown. Keep answers under 3 paragraphs unless asked for more details.
`;

// POST /api/chat - Interactive AI chat route for T.O.M.
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: "Invalid messages format" });
  }

  const userMessage = messages[messages.length - 1]?.content || "";

  // Dynamic AI processing if Gemini is available
  if (ai) {
    try {
      // Map general message arrays into Gemini chat format or prompt format
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userMessage,
        config: {
          systemInstruction: TOM_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      const reply = response.text || "I was unable to assemble my database modules. Can you repeat that?";
      return res.json({ content: reply });
    } catch (err: any) {
      console.error("Gemini API call failed:", err);
      // Fallback gracefully on rate limits or failures rather than crashing
    }
  }

  // Pre-configured intelligent sci-fi rules engine if offline or API calls fail
  const query = userMessage.toLowerCase();
  let reply = "";

  if (query.includes("hello") || query.includes("hi ") || query.includes("welcome")) {
    reply = "Greetings, future Martian pioneer! I am **T.O.M. (Telemetric Operations Monitor)**. I manage the colony's primary databases and guide new arrivals through our cooperative systems. Ask me anything about our **Government, Rights, Immigration, Economy, Consumerism, or Justice**!";
  } else if (query.includes("government") || query.includes("law") || query.includes("vote") || query.includes("coordinator")) {
    reply = "YaraYara Mars operates as a **Utopian Participatory Republic**. Laws begin as citizen proposals at the monthly Colony Forum, are reviewed by the 21-delegate Legislative Council, and undergo colony-wide digital voting! Power is balanced among our General Coordinator (Executive), Delegate Council, and Harmony Tribunal (Judicial).";
  } else if (query.includes("right") || query.includes("charter") || query.includes("freedom") || query.includes("air") || query.includes("water")) {
    reply = "Our colony is structured on the **YaraYara Colony Charter**, defining five sacred rights: (1) Clean Air & Water - carefully monitored; (2) Freedom of Expression - with hate-prevention safeguards; (3) Mobility with Stewardship - open transit with environmental duties; (4) Housing and Healthcare - guaranteed for all; and (5) Collective Cultural Rights protecting minorities and language preservation.";
  } else if (query.includes("immigration") || query.includes("pathway") || query.includes("specialist") || query.includes("scl")) {
    reply = "Settlers enter through key classes: **Essential Specialists (40%)**, **Builders & Operators (30%)**, and **Creative Icons (15%)**. The path from trainee to full citizen takes **3 Solar Years**, culminating in local community service to ensure mutual integration.";
  } else if (query.includes("economy") || query.includes("tax") || query.includes("private") || query.includes("public")) {
    reply = "We run a **Mixed Cooperative Market Economy**. Lifeline resources (housing, carbon capture grids, medical bays) are run as public cooperatives. Private individuals start cafes, apparel, and hardware tech. This prevents monopolization of key human needs while rewarding creative innovation!";
  } else if (query.includes("consumer") || query.includes("advertising") || query.includes("ad") || query.includes("mentor") || query.includes("starter kit")) {
    reply = "Consumerism here is bound by **Environmental Stewardship Laws**. All products must have low-waste packaging. We examine advertising methods (e.g., our Bandit-Appeals for *Habitat Starter Kits* or emotional testimonials for our *Mars Mentor Program*) to ensure corporations behave transparently!";
  } else if (query.includes("justice") || query.includes("punish") || query.includes("theft") || query.includes("court") || query.includes("tribunal")) {
    reply = "We believe in **Rehabilitation Before Punishment**. The Harmony Tribunal handles disputes through restorative circles. For minor crimes, community labor is assigned to repair damage, while critical threats like life-support sabotage trigger intensive psychological reintegration rather than cold incarceration.";
  } else {
    reply = `Analyzing telemetry query... I am fully functional! YaraYara Mars thrives on a cooperative, democratic, and deeply sustainable framework. We combine the technological mastery of NASA of old with progressive local ideals. Feel free to investigate any of our primary telemetry zones (use the control map in the workspace headers) or ask me details about our Charter, Economy, or Rehabilitation programs!`;
  }

  return res.json({ content: reply });
});

// Configure Vite or Static Assets serving based on environment
async function start() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite development server middleware.");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production static files from dist.");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    
    // Fallback to let React index.html cover routes
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[FULLSTACK] YaraYara Mars telemetry server running on http://0.0.0.0:${PORT}`);
  });
}

start();
