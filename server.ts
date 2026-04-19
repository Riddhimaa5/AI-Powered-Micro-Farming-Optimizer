import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Disease Detection API
  app.post("/detect-disease", (req, res) => {
    // In a real app, we'd process the image here
    setTimeout(() => {
      res.json({
        disease: "Tomato Early Blight",
        confidence: 0.91,
        treatment: [
          "Remove infected leaves",
          "Use copper fungicide",
          "Improve airflow",
          "Avoid overhead watering"
        ]
      });
    }, 1500);
  });

  // Mock Chatbot API
  app.post("/chat", (req, res) => {
    const { message, language } = req.body;
    
    const responses: Record<string, string> = {
      en: "Possible reasons include nitrogen deficiency or fungal infection. Try adding organic compost.",
      hi: "संभावित कारणों में नाइट्रोजन की कमी या फंगल संक्रमण शामिल हैं। जैविक खाद डालने का प्रयास करें।",
      ta: "சாத்தியமான காரணங்களில் நைட்ரஜன் குறைபாடு அல்லது பூஞ்சை தொற்று ஆகியவை அடங்கும்.",
      te: "సాధ్యమయ్యే కారణాలలో నైట్రోజన్ లోపం లేదా శిలీంధ్ర సంక్రమణ ఉన్నాయి.",
      kn: "ಸಾಧ್ಯವಿರುವ ಕಾರಣಗಳಲ್ಲಿ ಸಾರಜನಕದ ಕೊರತೆ ಅಥವಾ ಶಿಲೀಂಧ್ರಗಳ ಸೋಂಕು ಸೇರಿವೆ.",
      ml: "സാധ്യമായ കാരണങ്ങളിൽ നൈട്രജൻ കുറവോ ഫംഗസ് ബാധയോ ഉൾപ്പെടുന്നു.",
      mr: "संभाव्य कारणांमध्ये नायट्रोजनची कमतरता किंवा बुरशीजन्य संसर्ग यांचा समावेश होतो.",
      bn: "সম্ভাব্য কারণগুলির মধ্যে নাইট্রোজেনের অভাব বা ছত্রাক সংক্রমণ অন্তর্ভুক্ত রয়েছে।",
      gu: "સંભવિત કારણોમાં નાઇટ્રોજનની ઉણપ અથવા ફૂગના ચેપનો સમાવેશ થાય છે.",
      pa: "ਸੰਭਵ ਕਾਰਨਾਂ ਵਿੱਚ ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਕਮੀ ਜਾਂ ਫੰਗਲ ਇਨਫੈਕਸ਼ਨ ਸ਼ਾਮਲ ਹਨ।"
    };

    const reply = responses[language] || responses['en'];

    setTimeout(() => {
      res.json({ reply });
    }, 800);
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
