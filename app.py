import io
import random
from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from PIL import Image

# ─── App Setup ────────────────────────────────────────────────────────────────

app = FastAPI(title="AI Micro Farming Optimizer", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ─── Constants ────────────────────────────────────────────────────────────────

SUPPORTED_LANGUAGES = {"en", "hi", "kn", "ta", "te", "ml", "mr", "bn", "gu", "pa"}

DISEASE_DB = [
    {
        "disease": "Tomato Early Blight",
        "confidence": round(random.uniform(0.85, 0.97), 2),
        "treatment": [
            "Remove and destroy infected leaves immediately",
            "Apply copper-based fungicide every 7–10 days",
            "Improve airflow by pruning dense foliage",
            "Avoid overhead watering; water at soil level",
            "Rotate crops next season to break disease cycle",
        ],
    },
    {
        "disease": "Powdery Mildew",
        "confidence": round(random.uniform(0.80, 0.95), 2),
        "treatment": [
            "Spray diluted neem oil solution on affected areas",
            "Apply baking soda + water mixture (1 tsp per litre)",
            "Ensure good sunlight and air circulation",
            "Remove heavily infected plant parts",
        ],
    },
    {
        "disease": "Leaf Rust",
        "confidence": round(random.uniform(0.82, 0.93), 2),
        "treatment": [
            "Use sulfur-based fungicide as early as possible",
            "Avoid wetting leaves when watering",
            "Remove infected debris from soil surface",
            "Plant resistant varieties next season",
        ],
    },
    {
        "disease": "Bacterial Leaf Spot",
        "confidence": round(random.uniform(0.78, 0.92), 2),
        "treatment": [
            "Apply copper hydroxide spray",
            "Avoid working in the field when plants are wet",
            "Remove and bag infected plant material",
            "Disinfect tools between plants",
        ],
    },
    {
        "disease": "Healthy Plant",
        "confidence": round(random.uniform(0.90, 0.99), 2),
        "treatment": [
            "No disease detected — plant appears healthy!",
            "Continue regular watering and fertilisation schedule",
            "Monitor for early signs of pests or discolouration",
        ],
    },
]

# Mock multilingual responses keyed by language
CHAT_RESPONSES: dict[str, list[str]] = {
    "en": [
        "Yellow leaves are often caused by nitrogen deficiency. Try adding organic compost or a balanced NPK fertiliser.",
        "Wilting can indicate root rot or under-watering. Check soil moisture and ensure proper drainage.",
        "Brown spots on leaves usually suggest fungal infection. Apply neem oil or a copper fungicide.",
        "For best yield, ensure your crops get at least 6 hours of direct sunlight and consistent watering.",
        "Pest damage appears as irregular holes in leaves. Use neem oil spray or introduce beneficial insects.",
    ],
    "hi": [
        "पत्तियों का पीला होना अक्सर नाइट्रोजन की कमी के कारण होता है। जैविक खाद या NPK उर्वरक डालें।",
        "मुरझाना जड़ सड़न या कम पानी का संकेत हो सकता है। मिट्टी की नमी जांचें।",
        "पत्तियों पर भूरे धब्बे फंगल संक्रमण का संकेत हैं। नीम का तेल या तांबे का कवकनाशी लगाएं।",
        "बेहतर उपज के लिए फसलों को कम से कम 6 घंटे सीधी धूप और नियमित पानी दें।",
        "कीट क्षति पत्तियों में अनियमित छेद के रूप में दिखती है। नीम तेल स्प्रे का उपयोग करें।",
    ],
    "kn": [
        "ಎಲೆಗಳ ಹಳದಿ ಬಣ್ಣ ಸಾಮಾನ್ಯವಾಗಿ ಸಾರಜನಕದ ಕೊರತೆಯಿಂದ ಉಂಟಾಗುತ್ತದೆ. ಜೈವಿಕ ಗೊಬ್ಬರ ಅಥವಾ NPK ಗೊಬ್ಬರ ಬಳಸಿ.",
        "ಒಣಗುವಿಕೆಯು ಬೇರು ಕೊಳೆ ಅಥವಾ ನೀರಿನ ಕೊರತೆಯ ಸೂಚನೆ. ಮಣ್ಣಿನ ತೇವಾಂಶ ಪರಿಶೀಲಿಸಿ.",
        "ಎಲೆಗಳ ಮೇಲೆ ಕಂದು ಚುಕ್ಕೆಗಳು ಶಿಲೀಂಧ್ರ ಸೋಂಕಿನ ಸಂಕೇತ. ಬೇವಿನ ಎಣ್ಣೆ ಅಥವಾ ತಾಮ್ರದ ಶಿಲೀಂಧ್ರನಾಶಕ ಬಳಸಿ.",
    ],
    "ta": [
        "இலைகள் மஞ்சளாவது பெரும்பாலும் நைட்ரஜன் குறைபாட்டால் ஏற்படுகிறது. இயற்கை உரம் அல்லது NPK உரம் பயன்படுத்துங்கள்.",
        "வாடுவது வேர் அழுகல் அல்லது குறைந்த நீர்ப்பாசனத்தின் அறிகுறியாக இருக்கலாம். மண் ஈரப்பதத்தை சரிபாருங்கள்.",
        "இலைகளில் பழுப்பு புள்ளிகள் பூஞ்சை தொற்றைக் குறிக்கின்றன. வேப்ப எண்ணெய் அல்லது செம்பு பூஞ்சைக்கொல்லி பயன்படுத்துங்கள்.",
    ],
    "te": [
        "ఆకులు పసుపు రంగుకు మారడం తరచుగా నైట్రోజన్ లోపం వల్ల జరుగుతుంది. సేంద్రీయ ఎరువు లేదా NPK ఎరువు వేయండి.",
        "వాడిపోవడం వేర్లు కుళ్ళడం లేదా తక్కువ నీటిపారుదల సంకేతం. మట్టి తేమను తనిఖీ చేయండి.",
        "ఆకులపై గోధుమ రంగు మచ్చలు శిలీంధ్ర సంక్రమణను సూచిస్తాయి. వేప నూనె లేదా రాగి శిలీంధ్రనాశినిని ఉపయోగించండి.",
    ],
    "ml": [
        "ഇലകൾ മഞ്ഞനിറമാകുന്നത് പലപ്പോഴും നൈട്രജൻ കുറവ് മൂലമാണ്. ജൈവ വളം അല്ലെങ്കിൽ NPK വളം ഉപയോഗിക്കുക.",
        "വാടൽ വേരുകൾ അഴുകൽ അല്ലെങ്കിൽ കുറഞ്ഞ ജലസേചനത്തിന്റെ ലക്ഷണമാകാം. മണ്ണിന്റെ ഈർപ്പം പരിശോധിക്കുക.",
        "ഇലകളിൽ തവിട്ടുനിറ പുള്ളികൾ ഫംഗസ് ബാധയെ സൂചിപ്പിക്കുന്നു. വേപ്പ് എണ്ണ അല്ലെങ്കിൽ ചെമ്പ് കുമിൾനാശിനി ഉപയോഗിക്കുക.",
    ],
    "mr": [
        "पानांचे पिवळे होणे बहुतेकदा नायट्रोजनच्या कमतरतेमुळे होते. सेंद्रिय खत किंवा NPK खत घाला.",
        "कोमेजणे हे मुळे कुजणे किंवा कमी पाण्याचे लक्षण असू शकते. मातीचा ओलावा तपासा.",
        "पानांवर तपकिरी डाग बुरशीजन्य संसर्ग दर्शवतात. कडुलिंबाचे तेल किंवा तांबे बुरशीनाशक वापरा.",
    ],
    "bn": [
        "পাতা হলুদ হওয়া প্রায়ই নাইট্রোজেনের অভাবের কারণে হয়। জৈব সার বা NPK সার ব্যবহার করুন।",
        "শুকিয়ে যাওয়া মূলের পচন বা কম সেচের লক্ষণ হতে পারে। মাটির আর্দ্রতা পরীক্ষা করুন।",
        "পাতায় বাদামী দাগ ছত্রাক সংক্রমণের ইঙ্গিত দেয়। নিম তেল বা তামার ছত্রাকনাশক ব্যবহার করুন।",
    ],
    "gu": [
        "પાંદડાં પીળાં પડવાનું ઘણીવાર નાઇટ્રોજનની ઉણપને કારણે થાય છે. જૈવ ખાતર અથવા NPK ખાતર નાખો.",
        "કરમાઈ જવું એ મૂળ સડો અથવા ઓછા સિંચાઈનું સૂચન હોઈ શકે. જમીનની ભેજ તપાસો.",
        "પાંદડા પર ભૂરા ડાઘ ફૂગના ચેપ સૂચવે છે. લીમડાનું તેલ અથવા તાંબાની ફૂગનાશક દવા વાપરો.",
    ],
    "pa": [
        "ਪੱਤਿਆਂ ਦਾ ਪੀਲਾ ਪੈਣਾ ਅਕਸਰ ਨਾਈਟ੍ਰੋਜਨ ਦੀ ਕਮੀ ਕਾਰਨ ਹੁੰਦਾ ਹੈ। ਜੈਵਿਕ ਖਾਦ ਜਾਂ NPK ਖਾਦ ਪਾਓ।",
        "ਮੁਰਝਾਉਣਾ ਜੜ੍ਹ ਸੜਨ ਜਾਂ ਘੱਟ ਸਿੰਚਾਈ ਦੀ ਨਿਸ਼ਾਨੀ ਹੋ ਸਕਦੀ ਹੈ। ਮਿੱਟੀ ਦੀ ਨਮੀ ਜਾਂਚੋ।",
        "ਪੱਤਿਆਂ 'ਤੇ ਭੂਰੇ ਧੱਬੇ ਫੰਗਲ ਸੰਕ੍ਰਮਣ ਦਾ ਸੰਕੇਤ ਦਿੰਦੇ ਹਨ। ਨਿੰਮ ਦਾ ਤੇਲ ਜਾਂ ਤਾਂਬੇ ਦਾ ਉੱਲੀਨਾਸ਼ਕ ਵਰਤੋ।",
    ],
}

# ─── Models ───────────────────────────────────────────────────────────────────

class ChatRequest(BaseModel):
    message: str
    language: str = "en"

# ─── Helpers ──────────────────────────────────────────────────────────────────

def mock_detect(image: Image.Image) -> dict:
    """Mock disease detection — replace with real ML model inference."""
    # In production: pass resized image through a TFLite / ONNX model
    result = random.choice(DISEASE_DB)
    # Recalculate confidence each call so numbers feel realistic
    result = dict(result, confidence=round(random.uniform(0.78, 0.97), 2))
    return result


def mock_chat_reply(message: str, language: str) -> str:
    """Mock chatbot reply in the requested language."""
    lang = language if language in SUPPORTED_LANGUAGES else "en"
    replies = CHAT_RESPONSES.get(lang, CHAT_RESPONSES["en"])
    return random.choice(replies)

# ─── Routes ───────────────────────────────────────────────────────────────────

@app.get("/")
async def root():
    return {"status": "ok", "app": "AI Micro Farming Optimizer"}


@app.post("/detect-disease")
async def detect_disease(image: UploadFile = File(...)):
    """
    Accept a plant leaf image, resize it, run (mock) disease detection.
    Returns disease name, confidence score, and treatment steps.
    """
    # Validate file type
    if image.content_type not in ("image/jpeg", "image/png", "image/webp", "image/jpg"):
        raise HTTPException(
            status_code=400,
            detail="Unsupported file type. Upload a JPEG, PNG, or WebP image.",
        )

    try:
        contents = await image.read()
        img = Image.open(io.BytesIO(contents)).convert("RGB")
        img = img.resize((224, 224), Image.LANCZOS)
    except Exception:
        raise HTTPException(status_code=400, detail="Could not read image. Please upload a valid image file.")

    result = mock_detect(img)
    return JSONResponse(content=result)


@app.post("/chat")
async def chat(req: ChatRequest):
    """
    Accept a farming question and a language code.
    Returns an AI-generated reply in the requested language.
    """
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty.")

    lang = req.language if req.language in SUPPORTED_LANGUAGES else "en"
    reply = mock_chat_reply(req.message, lang)
    return JSONResponse(content={"reply": reply})


@app.get("/health")
async def health():
    return {"status": "healthy", "supported_languages": sorted(SUPPORTED_LANGUAGES)}
