export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: { message: "Method Not Allowed" } });
    }
    const API_KEY = process.env.GEMINI_API_KEY;
    const p1 = "generativelanguage";
    const p2 = "googleapis";
    const url = "https://" + p1 + "." + p2 + ".com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + encodeURIComponent(API_KEY);

    const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body)
    });
    const data = await response.json();
    return res.status(response.status).json(data);
}
