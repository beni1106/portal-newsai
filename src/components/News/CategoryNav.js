import Link from 'next/link';
import { useRouter } from 'next/router';

export default function CategoryNav() {
    const router = useRouter();

    return (
        <nav className="mb-8 overflow-x-auto whitespace-nowrap py-3 bg-white border-b">
            <div className="container mx-auto px-4">
                <ul className="flex space-x-4">
                    <li>
                        <Link
                            href="/"
                            className={`py-2 px-4 rounded-md text-sm font-medium ${!router.query.category ? 'bg-blue-100 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}`}
                        >
                            AI News
                        </Link>
                    </li>
                </ul>
            </div>
        </nav>
    );
}
