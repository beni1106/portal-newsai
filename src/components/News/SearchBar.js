import { useState } from 'react';
import { useRouter } from 'next/router';
import { useLocalStorage } from '../../hooks/useLocalStorage';



const popularKeywords = ['AI', 'Machine Learning', 'Deep Learning', 'ChatGPT', 'Generative AI'];

export default function SearchBar() {
    const router = useRouter();
    const [lastSearch, setLastSearch] = useLocalStorage('lastSearch', '');
    const [searchTerm, setSearchTerm] = useState('');
    const [showSuggestions, setShowSuggestions] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchTerm.trim()) return;

        setLastSearch(searchTerm);
        router.push(`/search?q=${encodeURIComponent(searchTerm)}`);
    };

    const handleSuggestionClick = (keyword) => {
        setSearchTerm(keyword);
        setShowSuggestions(false);
        setLastSearch(keyword);
        router.push(`/search?q=${encodeURIComponent(keyword)}`);
    };

    const handleClear = () => {
        setSearchTerm('');
    };

    return (
        <div className="relative w-full">
            <form onSubmit={handleSearch} className="flex w-full mb-8">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)} // delay untuk klik suggestion
                    placeholder={lastSearch ? `Search news (last: ${lastSearch})` : 'Search news...'}
                    className="flex-grow px-4 py-2 text-black border rounded-l-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Search news"
                />
                {searchTerm && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-20 top-1/2 transform -translate-y-1/2 px-8 text-gray-500 hover:text-gray-800"
                    >
                        ✕
                    </button>
                )}
                <button
                    type="submit"
                    className="px-6 py-2 bg-blue-600 text-white rounded-r-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    Search
                </button>
            </form>

            {/* Suggestions */}
            {showSuggestions && (searchTerm || lastSearch) && (
                <div className="absolute z-10 bg-white dark:bg-gray-700 border w-full mt-1 rounded-md shadow-md">
                    {popularKeywords
                        .filter((k) =>
                            k.toLowerCase().includes(searchTerm.toLowerCase())
                        )
                        .map((keyword) => (
                            <div
                                key={keyword}
                                onClick={() => handleSuggestionClick(keyword)}
                                className="px-4 py-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600"
                            >
                                {keyword}
                            </div>
                        ))}
                    {lastSearch && !popularKeywords.includes(lastSearch) && (
                        <div
                            onClick={() => handleSuggestionClick(lastSearch)}
                            className="px-4 py-2 cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-600 font-semibold"
                        >
                            Last search: {lastSearch}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
