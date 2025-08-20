// pages/index.js
import Head from "next/head";
import { useState, useEffect } from "react";
import { useRouter } from "next/router";
import ArticleList from "../components/News/ArticleList";
import Pagination from "../components/News/Pagination";
import { useArticles } from "../context/ArticleContext";

export default function Home() {
    const router = useRouter();
    const { filter = "all", page = 1 } = router.query;
    const { articles, loading, error } = useArticles();

    const [query, setQuery] = useState("");
    const currentPage = parseInt(page, 10) || 1;
    const pageSize = 12;

    // 🔹 Filter + search
    // 🔹 Filter + search
    // 🔹 Filter + search
    const filteredArticles = articles.filter((a) => {
        const matchesSearch =
            a.title.toLowerCase().includes(query.toLowerCase()) ||
            a.description?.toLowerCase().includes(query.toLowerCase());

        let matchesFilter = true;

        if (filter === "latest") {
            matchesFilter = true; // ambil semua artikel terbaru
        } else if (filter === "trending") {
            // artikel panjang + baru dianggap trending
            const publishedDate = new Date(a.publishedAt);
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7); // 7 hari terakhir

            matchesFilter =
                (a.title.length > 60 || (a.description && a.description.length > 100)) &&
                publishedDate >= sevenDaysAgo;
        }

        return matchesSearch && matchesFilter;
    });

    // 🔹 Sort jika latest
    const sortedArticles =
        filter === "latest"
            ? [...filteredArticles].sort(
                (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
            )
            : filteredArticles;

    // 🔹 Pagination
    const totalPages = Math.ceil(sortedArticles.length / pageSize) || 1;
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedArticles = sortedArticles.slice(
        startIndex,
        startIndex + pageSize
    );

    // 🔹 Reset ke page 1 saat search berubah
    const handleSearchChange = (e) => {
        setQuery(e.target.value);
        router.push({ pathname: "/", query: { filter, page: 1 } });
    };

    return (
        <>
            <Head>
                <title>News Portal AI</title>
            </Head>

            <main className="container mx-auto px-6 py-12">
                <h1 className="text-2xl font-bold text-center mb-6">AI News Portal</h1>

                {/* 🔍 Search bar */}
                <div className="flex justify-center mb-8">
                    <input
                        type="text"
                        placeholder="Search news..."
                        value={query}
                        onChange={handleSearchChange}
                        className="border p-2 rounded w-2/3"
                    />
                </div>

                {/* 📰 List berita */}
                <ArticleList
                    articles={paginatedArticles}
                    loading={loading}
                    error={error}
                />

                {/* 🔹 Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    baseUrl={`/?filter=${filter}`}
                />
            </main>
        </>
    );
}
