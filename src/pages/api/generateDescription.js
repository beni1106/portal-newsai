import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY,
});

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({ message: "Method not allowed" });
    }

    const { content, title } = req.body;

    try {
        const response = await client.chat.completions.create({
            model: "gpt-4o-mini", // bisa pakai gpt-3.5-turbo juga
            messages: [
                {
                    role: "system",
                    content:
                        "You are an assistant that summarizes news articles briefly and always replies in English.",
                },
                {
                    role: "user",
                    content: `Write a short and natural English description (1-2 sentences) for the article titled "${title}". Content: ${content}`,
                },
            ],
            max_tokens: 80,
        });

        const description =
            response.choices[0]?.message?.content || "No description available";

        res.status(200).json({ description });
    } catch (error) {
        console.error("AI Error:", error);
        res.status(500).json({ message: "Failed to generate description" });
    }
}
