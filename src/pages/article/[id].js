import Head from "next/head";
import Image from "next/image";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useArticles } from "../../context/ArticleContext";

const fallbackImages = [
    "/images/default-ai-1.png",
    "/images/default-ai-2.png",
    "/images/default-ai-3.png",
    "/images/default-ai-4.png",
];

export default function ArticlePage() {
    const router = useRouter();
    const { id } = router.query;
    const { articles } = useArticles();

    const [article, setArticle] = useState(null);
    const [imgSrc, setImgSrc] = useState(null);
    const [showContent, setShowContent] = useState(false); // kontrol fade-in

    useEffect(() => {
        if (!id) return;

        const [title, url] = decodeURIComponent(id).split("|");
        const found = articles.find((a) => a.url === url);
        const selected = found || { title, url };

        setArticle(selected);
        setImgSrc(
            selected?.urlToImage ||
            fallbackImages[Math.floor(Math.random() * fallbackImages.length)]
        );

        // fade-in delay
        const timer = setTimeout(() => setShowContent(true), 300);
        return () => clearTimeout(timer);
    }, [id, articles]);

    if (!article) return null; // sementara bisa juga tampilkan skeleton

    return (
        <div>
            <Head>
                <title>{article.title} | NewsPortal</title>
            </Head>

            <article
                className={`max-w-4xl mx-auto bg-white dark:bg-gray-800 shadow-md rounded-xl overflow-hidden mt-8 transition-opacity duration-500 ${showContent ? "opacity-100" : "opacity-0"
                    }`}
            >
                <div className="relative h-64 md:h-96 w-full">
                    <Image
                        src={imgSrc}
                        alt={article.title}
                        fill
                        className="object-cover"
                        onError={() =>
                            setImgSrc(
                                fallbackImages[Math.floor(Math.random() * fallbackImages.length)]
                            )
                        }
                        priority
                    />
                </div>

                <div className="p-6">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                        {article.title}
                    </h1>

                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        {article.source?.name} ·{" "}
                        {article.publishedAt
                            ? new Date(article.publishedAt).toLocaleDateString()
                            : ""}
                    </p>

                    <p className="text-sm text-gray-800 dark:text-gray-200 italic mb-4">
                        🤖 AI Summary:{" "}
                        {article.description
                            ? `Here’s a quick breakdown — ${article.description}`
                            : "No description available."}
                    </p>

                    <a
                        href={article.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-blue-600 hover:underline font-medium"
                    >
                        Read Full Article →
                    </a>
                </div>
            </article>
        </div>
    );
}
