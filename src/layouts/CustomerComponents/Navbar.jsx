import {
    ShoppingCart,
    Search,
    Heart,
    User,
    Menu,
    Star,
    ArrowRight,
    Truck,
    Shield,
    RefreshCw,
    Award,
    Phone,
    Mail,
    MapPin,
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    ChevronRight,
    Zap,
    Gift,
    Clock,
    CheckCircle2
} from "lucide-react"

const Navbar = () => {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-gray-800 bg-black/95 backdrop-blur supports-[backdrop-filter]:bg-black/60">
            <div className="container mx-auto px-4">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center space-x-8">
                        <a href="/" className="flex items-center space-x-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-green-500 to-green-400 shadow-lg">
                                <ShoppingCart className="h-5 w-5 text-white" />
                            </div>
                            <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                                ShopEase
                            </span>
                        </a>

                        <nav className="hidden md:flex items-center space-x-6">
                            <a href="#" className="text-sm font-medium text-gray-300 hover:text-green-300 transition-colors">
                                Home
                            </a>
                            <a href="#" className="text-sm font-medium text-gray-300 hover:text-green-300 transition-colors">
                                Shop
                            </a>
                            <a href="#" className="text-sm font-medium text-gray-300 hover:text-green-300 transition-colors">
                                Categories
                            </a>
                            <a href="#" className="text-sm font-medium text-gray-300 hover:text-green-300 transition-colors">
                                About
                            </a>
                            <a href="#" className="text-sm font-medium text-gray-300 hover:text-green-300 transition-colors">
                                Contact
                            </a>
                        </nav>
                    </div>

                    <div className="flex items-center space-x-4">
                        <div className="hidden md:flex items-center space-x-2">
                            <div className="relative">
                                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-gray-400" />
                                <input
                                    type="search"
                                    placeholder="Search products..."
                                    className="w-64 pl-8 pr-3 py-2 bg-gray-900 border border-gray-700 rounded-md text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        <button className="p-2 text-gray-300 hover:text-green-300 hover:bg-gray-900 rounded-md transition-colors">
                            <Heart className="h-5 w-5" />
                        </button>
                        <button className="p-2 text-gray-300 hover:text-green-300 hover:bg-gray-900 rounded-md transition-colors">
                            <User className="h-5 w-5" />
                        </button>
                        <button className="relative p-2 text-gray-300 hover:text-green-300 hover:bg-gray-900 rounded-md transition-colors">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-gradient-to-r from-green-500 to-green-400 text-xs text-white flex items-center justify-center">
                                2
                            </span>
                        </button>
                        <button className="md:hidden p-2 text-gray-300 hover:text-green-300 rounded-md transition-colors">
                            <Menu className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>
        </header>
    )
}

export default Navbar