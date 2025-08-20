import axios from "axios";

const newsApiKey = process.env.NEWSAPI_KEY;
const gnewsKey = process.env.GNEWS_KEY;
const guardianKey = process.env.GUARDIAN_KEY;

const KEYWORDS = [
    "AI", "Artificial Intelligence", "Machine Learning", "Deep Learning",
    "Chat GPT", "Deepseek", "Generative AI", "Claude", "OpenAI", "GPT-4",
    "Gemini AI", "AI Ethics", "AI Safety", "AI Regulation", "AI Chip",
    "Edge AI", "AI Workforce", "Anthropic", "Mistral", "Cohere",
    "Stability AI", "Midjourney", "Runway", "Perplexity", "Character.ai",
    "Meta AI", "LLaMA", "PaLM", "Bard", "Copilot", "artificial intelligence"
];

export default async function handler(req, res) {
    const { searchTerm = "", page = 1, pageSize = 20 } = req.query;

    try {
        // 🔹 gabungan semua artikel
        let allArticles = [];

        // --- NEWSAPI ---
        try {
            const newsApiRes = await fetch(
                `https://newsapi.org/v2/everything?q=${encodeURIComponent(searchTerm || "AI")}&sortBy=relevancy&page=${page}&pageSize=${pageSize}&apiKey=${newsApiKey}`
            );
            const newsApiData = await newsApiRes.json();
            if (newsApiData.articles) {
                allArticles = allArticles.concat(newsApiData.articles);
            }
        } catch (err) {
            console.error("NewsAPI error:", err.message);
        }

        // --- GNEWS ---
        try {
            const gnewsRes = await fetch(
                `https://gnews.io/api/v4/search?q=${encodeURIComponent(searchTerm || "AI")}&lang=en&max=${pageSize}&page=${page}&apikey=${gnewsKey}`
            );
            const gnewsData = await gnewsRes.json();
            if (gnewsData.articles) {
                allArticles = allArticles.concat(gnewsData.articles);
            }
        } catch (err) {
            console.error("GNews error:", err.message);
        }

        // --- GUARDIAN ---
        try {
            const guardianRes = await fetch(
                `https://content.guardianapis.com/search?q=${encodeURIComponent(searchTerm || "AI")}&page=${page}&page-size=${pageSize}&api-key=${guardianKey}&show-fields=all`
            );
            const guardianData = await guardianRes.json();
            if (guardianData.response?.results) {
                const guardianArticles = guardianData.response.results.map((a) => ({
                    title: a.webTitle,
                    description: a.fields?.trailText,
                    url: a.webUrl,
                    publishedAt: a.webPublicationDate,
                    source: { name: "The Guardian" },
                    urlToImage: a.fields?.thumbnail || null,
                }));
                allArticles = allArticles.concat(guardianArticles);
            }
        } catch (err) {
            console.error("Guardian error:", err.message);
        }

        console.log("🔍 Final response count:", allArticles.length);

        res.setHeader("Cache-Control", "no-store");
        res.status(200).json({ articles: allArticles });
    } catch (error) {
        console.error("AI News API error:", error);
        res.status(500).json({ error: "Failed to fetch AI news" });
    }
}
