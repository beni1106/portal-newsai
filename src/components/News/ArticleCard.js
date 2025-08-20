// components/News/ArticleCard.js
import { useState } from "react";
import { useRouter } from "next/router";
import Image from "next/image";

const fallbackImages = [
    "/images/default-ai-1.png",
    "/images/default-ai-2.png",
    "/images/default-ai-3.png",
    "/images/default-ai-4.png",
];

export default function ArticleCard({ article }) {
    const router = useRouter();
    const [imgSrc, setImgSrc] = useState(
        article.urlToImage || fallbackImages[Math.floor(Math.random() * fallbackImages.length)]
    );
    const [loading, setLoading] = useState(false);

    const handleReadFull = () => {
        setLoading(true);

        // Encode title + url sebagai id
        const id = encodeURIComponent(`${article.title}|${article.url}`);

        // Navigasi ke halaman dynamic route
        router.push(`/article/${id}`);
    };

    return (
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden">
            <div className="relative h-48 w-full">
                <Image
                    src={imgSrc}
                    alt={article.title}
                    fill
                    className="object-cover"
                    onError={() =>
                        setImgSrc(fallbackImages[Math.floor(Math.random() * fallbackImages.length)])
                    }
                />
            </div>
            <div className="p-4">
                <h2 className="font-bold text-lg mb-2">{article.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                    {article.description || "No description available."}
                </p>
                <button
                    onClick={handleReadFull}
                    className="text-blue-600 hover:underline font-medium"
                    disabled={loading}
                >
                    {loading ? "Loading..." : "Read Full Article →"}
                </button>
            </div>
        </div>
    );
}
