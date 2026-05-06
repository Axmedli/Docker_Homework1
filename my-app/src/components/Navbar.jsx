import { Link, useLocation, useNavigate } from "react-router-dom"
import { useTokens } from "../stores/tokenStore"
import { useDarkmode } from "../stores/darkmodeStore"
import LanguageSelector from "./LanguageSelector"
import { useTranslation } from "react-i18next"

const Navbar = () => {
    const { t } = useTranslation()
    const { accessToken, clearTokens } = useTokens()
    const { isDarkmodeActive, toggleDarkmode } = useDarkmode()
    const location = useLocation()
    const navigate = useNavigate()

    const handleLogout = () => {
        clearTokens()
        navigate('/login')
    }

    return (
        <nav className={`bg-white dark:bg-gray-800 shadow-md ${isDarkmodeActive ? 'dark' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-xl font-bold text-gray-800 dark:text-white">
                            {t('navbar.brand')}
                        </Link>
                    </div>
                    <div className="flex items-center space-x-4">
                        <Link
                            to="/"
                            className={`px-3 py-2 rounded-md text-sm font-medium ${
                                location.pathname === '/'
                                    ? 'bg-gray-900 text-white dark:bg-gray-700'
                                    : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                            }`}
                        >
                            {t('navbar.home')}
                        </Link>
                        {!accessToken ? (
                            <Link
                                to="/login"
                                className={`px-3 py-2 rounded-md text-sm font-medium ${
                                    location.pathname === '/login'
                                        ? 'bg-gray-900 text-white dark:bg-gray-700'
                                        : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                                }`}
                            >
                                {t('navbar.login')}
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/profile"
                                    className={`px-3 py-2 rounded-md text-sm font-medium ${
                                        location.pathname === '/profile'
                                            ? 'bg-gray-900 text-white dark:bg-gray-700'
                                            : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700'
                                    }`}
                                >
                                    {t('navbar.profile')}
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="px-3 py-2 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                                >
                                    {t('navbar.logout')}
                                </button>
                            </>
                        )}
                        <LanguageSelector />
                        <button
                            onClick={toggleDarkmode}
                            className="p-2 rounded-md text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-700"
                        >
                            {isDarkmodeActive ? '☀️' : '🌙'}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    )
}

export default Navbar