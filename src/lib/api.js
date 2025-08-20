export async function fetchAINews(searchTerm = "", page = 1, pageSize = 20) {
    try {
        const res = await fetch(
            `/api/ainews?searchTerm=${encodeURIComponent(searchTerm)}&page=${page}&pageSize=${pageSize}`
        );

        if (!res.ok) {
            const errText = await res.text();
            throw new Error(`Failed to fetch AI news: ${res.status} ${errText}`);
        }

        const data = await res.json();

        // Pastikan selalu object { articles: [...] }
        return data.articles || [];
    } catch (err) {
        console.error("❌ fetchAINews error:", err.message);
        return [];
    }
}