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

const Footer = () => {
    return (
        <footer className="bg-black text-gray-300 py-16 border-t border-gray-800">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="space-y-6">
                        <div className="flex items-center space-x-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-r from-green-500 to-green-400 shadow-lg">
                                <ShoppingCart className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-2xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                                ShopEase
                            </span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Your trusted online shopping destination for quality products at great prices. Shop with confidence and
                            convenience in our premium marketplace.
                        </p>
                        <div className="flex space-x-4">
                            <button className="p-3 text-gray-400 hover:text-green-300 hover:bg-gray-900 rounded-lg transition-all duration-300 transform hover:scale-110">
                                <Facebook className="h-5 w-5" />
                            </button>
                            <button className="p-3 text-gray-400 hover:text-green-300 hover:bg-gray-900 rounded-lg transition-all duration-300 transform hover:scale-110">
                                <Instagram className="h-5 w-5" />
                            </button>
                            <button className="p-3 text-gray-400 hover:text-green-300 hover:bg-gray-900 rounded-lg transition-all duration-300 transform hover:scale-110">
                                <Twitter className="h-5 w-5" />
                            </button>
                            <button className="p-3 text-gray-400 hover:text-green-300 hover:bg-gray-900 rounded-lg transition-all duration-300 transform hover:scale-110">
                                <Youtube className="h-5 w-5" />
                            </button>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-white text-lg">Quick Links</h3>
                        <div className="space-y-3 text-sm">
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                About Us
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Contact
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                FAQ
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Shipping Info
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Returns
                            </a>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-white text-lg">Categories</h3>
                        <div className="space-y-3 text-sm">
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Fashion
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Electronics
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Home & Garden
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Sports
                            </a>
                            <a
                                href="#"
                                className="block text-gray-400 hover:text-green-300 transition-colors hover:translate-x-1 transform duration-300"
                            >
                                Books
                            </a>
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="font-semibold text-white text-lg">Contact Info</h3>
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center space-x-3 text-gray-400">
                                <MapPin className="h-4 w-4 text-green-400" />
                                <span>123 Shopping St, City, State 12345</span>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-400">
                                <Phone className="h-4 w-4 text-green-400" />
                                <span>+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center space-x-3 text-gray-400">
                                <Mail className="h-4 w-4 text-green-400" />
                                <span>support@shopease.com</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 mt-16 pt-8 text-center">
                    <p className="text-gray-400 flex items-center justify-center space-x-6">
                        <span>&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</span>
                        <span className="hidden md:block">•</span>
                        <span className="hidden md:block">🔒 Secure Shopping</span>
                        <span className="hidden md:block">•</span>
                        <span className="hidden md:block">🚚 Fast Delivery</span>
                        <span className="hidden md:block">•</span>
                        <span className="hidden md:block">💎 Premium Quality</span>
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer