import { useRouter } from "next/router";
import Head from "next/head";
import Layout from "../components/Layout/Layout";
import { useArticles } from "../context/ArticleContext";
import ArticleList from "../components/News/ArticleList";

export default function SearchPage() {
    const router = useRouter();
    const { q } = router.query;
    const { articles, loading, error } = useArticles();

    if (!q) {
        return (
            <div>
                <Head>
                    <title>Search | NewsPortal</title>
                </Head>
                <p>Please enter a keyword to search for news.</p>
            </div>
        );
    }

    // 🔎 Filter articles by query (title, description, or content)
    const filteredArticles = articles.filter((article) =>
    (article.title?.toLowerCase().includes(q.toLowerCase()) ||
        article.description?.toLowerCase().includes(q.toLowerCase()) ||
        article.content?.toLowerCase().includes(q.toLowerCase()))
    );

    return (
        <div>
            <Head>
                <title>Search: {q} | NewsPortal</title>
            </Head>

            <h2 className="text-2xl font-bold mb-4">
                Search results for: <span className="text-blue-600">{q}</span>
            </h2>

            {loading && <p>Loading news...</p>}
            {error && <p>An error occurred while fetching the news.</p>}

            {!loading && !error && (
                filteredArticles.length > 0 ? (
                    <ArticleList articles={filteredArticles} />
                ) : (
                    <p className="text-gray-500">No results found for <b>{q}</b>.</p>
                )
            )}
        </div>
    );
}
