// api/speak.js
// Vercel Serverless Function — converts text to natural, humanlike speech
// using Azure AI Speech (Microsoft Cognitive Services).
// Your AZURE_SPEECH_KEY and AZURE_SPEECH_REGION are read from environment variables.

const AZURE_SPEECH_URL = "https://{region}.tts.speech.microsoft.com/cognitiveservices/v1";

// WilliamMultilingualNeural: A warm, calm male voice that speaks Telugu, English,
// and many other languages naturally. Excellent for a pilgrimage assistant.
const DEFAULT_VOICE = "en-AU-WilliamMultilingualNeural";

module.exports = async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type");
    if (req.method === "OPTIONS") return res.status(200).end();
    if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

    try {
        const apiKey = process.env.AZURE_SPEECH_KEY;
        const region = process.env.AZURE_SPEECH_REGION;
        if (!apiKey || !region) {
            return res.status(500).json({ error: "AZURE_SPEECH_KEY and AZURE_SPEECH_REGION must be configured on the server." });
        }

        const body = req.body && Object.keys(req.body).length ? req.body : JSON.parse(await readBody(req));
        const { text, voice, languageCode } = body;

        if (!text || typeof text !== "string") {
            return res.status(400).json({ error: "text is required" });
        }

        const safeText = text.slice(0, 1200);
        const selectedVoice = voice || DEFAULT_VOICE;
        const selectedLanguage = languageCode || "te-IN";

        const ttsRes = await fetch(AZURE_SPEECH_URL.replace("{region}", region), {
            method: "POST",
            headers: {
                "Content-Type": "application/ssml+xml",
                "Ocp-Apim-Subscription-Key": apiKey,
                "X-Microsoft-OutputFormat": "audio-24khz-48kbitrate-mono-mp3"
            },
            body: `<?xml version="1.0"?><speak version="1.0" xml:lang="${selectedLanguage}"><voice xml:lang="${selectedLanguage}" name="${selectedVoice}">${safeText}</voice></speak>`
        });

        if (!ttsRes.ok) {
            const errText = await ttsRes.text();
            console.error("Azure Speech error:", ttsRes.status, errText);
            return res.status(502).json({ error: "Azure Speech error", detail: errText });
        }

        const audioBuffer = Buffer.from(await ttsRes.arrayBuffer());
        return res.status(200).json({ audio: audioBuffer.toString("base64") });
    } catch (err) {
        console.error("Handler error:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
};

function readBody(req) {
    return new Promise((resolve, reject) => {
        let data = "";
        req.on("data", chunk => (data += chunk));
        req.on("end", () => resolve(data || "{}"));
        req.on("error", reject);
    });
}
