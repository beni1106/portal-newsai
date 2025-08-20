// hooks/useNews.js
import { useState, useEffect } from "react";
import axios from "axios";

export function useNews({ query = "", page = 1, pageSize = 10 }) {
    const [articles, setArticles] = useState([]);
    const [totalResults, setTotalResults] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchNews = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await axios.get("/api/ainews", {
                    params: { searchTerm: query, page, pageSize },
                });

                setArticles(res.data.articles || []);
                setTotalResults(res.data.totalResults || res.data.articles?.length || 0);
            } catch (err) {
                console.error("useNews error:", err.response?.data || err.message);
                setError("Failed to fetch AI news");
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, [query, page, pageSize]);

    return { articles, loading, error, totalResults };
}
