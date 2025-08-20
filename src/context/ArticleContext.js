import { createContext, useContext, useState, useEffect } from "react";
import { fetchAINews } from "../lib/api";

const ArticleContext = createContext();

export const ArticleProvider = ({ children }) => {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getNews = async () => {
            setLoading(true);
            setError(null);

            try {
                const data = await fetchAINews(); // sekarang array langsung
                if (!data || data.length === 0) throw new Error("No articles returned");

                setArticles(data); // langsung set ke state
            } catch (err) {
                console.error(err);
                setError("Failed to fetch AI news");
            } finally {
                setLoading(false);
            }
        };

        getNews();
    }, []);

    return (
        <ArticleContext.Provider value={{ articles, loading, error }}>
            {children}
        </ArticleContext.Provider>
    );
};

export const useArticles = () => useContext(ArticleContext);