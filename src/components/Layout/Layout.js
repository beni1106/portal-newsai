import { Cpu } from "lucide-react"
import { useRouter } from "next/router"

export default function Layout({ children, showHeader = true }) {
    const router = useRouter()
    const active = router.query.filter || "all"

    const handleFilter = (type) => {
        router.push(`/?filter=${type}`)
    }

    return (
        <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900">
            {showHeader && (
                <header className="bg-white dark:bg-gray-800 shadow-md py-7">
                    <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center">
                        <h1 className="flex items-center gap-2 text-3xl font-extrabold text-gray-900 dark:text-white">

                            News Portal AI
                        </h1>

                        {/* Navigation */}
                        <nav className="flex gap-6 mt-4 text-lg sm:mt-0">
                            <button
                                onClick={() => handleFilter("latest")}
                                className={`px-5 py-1 rounded-md ${active === "latest" ? "bg-blue-600 text-white " : "hover:bg-gray-200 dark:hover:bg-gray-700"}`}
                            >
                                Latest
                            </button>
                            <button
                                onClick={() => handleFilter("trending")}
                                className={`px-5 py-1 rounded-md ${active === "trending" ? "bg-blue-600 text-white" : "hover:bg-gray-200 dark:hover:bg-gray-700"}`}
                            >
                                Trending
                            </button>
                            <button
                                onClick={() => handleFilter("all")}
                                className={`px-5 py-1 rounded-md ${active === "all" ? "bg-blue-600 text-white" : "hover:bg-gray-200 dark:hover:bg-gray-700"}`}
                            >
                                All
                            </button>
                        </nav>
                    </div>
                </header>
            )}

            <main className="container mx-auto px-4 py-6 flex-grow">{children}</main>

            <footer className="bg-white dark:bg-gray-800 shadow-inner mt-12">
                <div className="container mx-auto px-4 py-6 flex justify-center items-center">
                    <p className="text-gray-600 dark:text-gray-400 text-center">
                        &copy; {new Date().getFullYear()} AI News | Curated by NewsPortal
                    </p>
                </div>
            </footer>
        </div>
    )
}
