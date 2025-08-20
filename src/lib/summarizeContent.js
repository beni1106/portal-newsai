// lib/summarizeContent.js
import OpenAI from "openai";

const client = new OpenAI({
    apiKey: process.env.NEXT_PUBLIC_OPENAI_API_KEY, // simpan di .env.local
});

export async function summarizeContent(text) {
    if (!text) return "No description available.";

    try {
        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "user",
                    content: `Ringkas artikel berikut dalam 2 kalimat singkat dan mudah dipahami:\n\n${text}`,
                },
            ],
            max_tokens: 100,
        });

        return response.choices[0].message.content.trim();
    } catch (error) {
        console.error("Error generating summary:", error);
        return "Description not available.";
    }
}
