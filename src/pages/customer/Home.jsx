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

const Home = () => {
    return (
        <main>
            {/* Hero Section */}
            <section className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black py-20 md:py-32">
                {/* Background Effects */}
                <div className="absolute inset-0">
                    <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-green-500/30 to-green-400/30 rounded-full blur-3xl animate-pulse"></div>
                    <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-r from-green-600/30 to-green-500/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-green-500/10 to-green-400/10 rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto px-4 relative">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div className="space-y-8">
                            <div className="space-y-4">
                                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-green-500 to-green-400 text-white text-sm font-medium shadow-lg">
                                    <Zap className="mr-1 h-3 w-3" />
                                    New Arrivals 2024
                                </div>
                                <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
                                    <span className="text-white">Discover Amazing</span>
                                    <span className="bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent block">
                                        Products
                                    </span>
                                </h1>
                                <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
                                    Shop the latest trends in fashion, electronics, home decor, and more. Quality products at unbeatable
                                    prices with premium service.
                                </p>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button className="px-8 py-4 text-lg font-medium bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center">
                                    Shop Now
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </button>
                                <button className="px-8 py-4 text-lg font-medium border-2 border-gray-600 text-gray-300 hover:bg-gray-900 hover:text-green-300 hover:border-green-500 rounded-lg transition-all duration-300">
                                    View Categories
                                </button>
                            </div>

                            <div className="flex items-center space-x-8 pt-8">
                                <div className="text-center group cursor-pointer">
                                    <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                                        100K+
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1">Happy Customers</div>
                                </div>
                                <div className="text-center group cursor-pointer">
                                    <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                                        50K+
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1">Products</div>
                                </div>
                                <div className="text-center group cursor-pointer">
                                    <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300">
                                        4.8
                                    </div>
                                    <div className="text-sm text-gray-400 mt-1">Rating</div>
                                </div>
                            </div>
                        </div>

                        <div className="relative">
                            <div className="relative z-10">
                                <img
                                    src="https://parspng.com/wp-content/uploads/2023/02/shoespng.parspng.com_.png"
                                    alt="Shopping Products"
                                    className="w-full h-[600px] object-cover rounded-2xl shadow-2xl border border-gray-800"
                                />
                            </div>
                            <div className="absolute -top-4 -right-4 w-72 h-72 bg-gradient-to-r from-green-500/40 to-green-400/40 rounded-full blur-3xl"></div>
                            <div className="absolute -bottom-4 -left-4 w-72 h-72 bg-gradient-to-r from-green-600/40 to-green-500/40 rounded-full blur-3xl"></div>

                            {/* Floating Elements */}
                            <div className="absolute -top-6 -left-6 bg-black border border-gray-700 rounded-2xl p-4 shadow-2xl animate-bounce">
                                <div className="flex items-center space-x-3">
                                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                                    <span className="text-sm font-medium text-white">Free Shipping</span>
                                </div>
                            </div>

                            <div className="absolute -bottom-6 -right-6 bg-black border border-gray-700 rounded-2xl p-4 shadow-2xl">
                                <div className="flex items-center space-x-3">
                                    <Award className="w-5 h-5 text-green-400" />
                                    <span className="text-sm font-medium text-white">Premium Quality</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-24 bg-gray-900/95">
                <div className="container mx-auto px-6">
                    <div className="text-center space-y-6 mb-20">
                        <h2 className="text-4xl md:text-5xl font-extrabold text-white bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                            Shop by Category
                        </h2>
                        <p className="text-xl text-gray-200 max-w-3xl mx-auto tracking-wide">
                            Discover our curated selection of top product categories
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: "Fashion", img: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=300&h=200&fit=crop", items: "2,500+ items" },
                            { name: "Electronics", img: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=300&h=200&fit=crop", items: "1,800+ items" },
                            { name: "Home & Garden", img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop", items: "3,200+ items" },
                            { name: "Sports", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&h=200&fit=crop", items: "1,200+ items" },
                        ].map((category, index) => (
                            <div
                                key={index}
                                className="group relative cursor-pointer border border-gray-700 bg-gray-900/70 backdrop-blur-xl rounded-xl shadow-xl hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500 overflow-hidden hover:border-green-500 transform hover:-translate-y-3"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={category.img}
                                        alt={category.name}
                                        className="w-full h-56 object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-400 opacity-0 group-hover:opacity-100 transform scale-x-0 group-hover:scale-x-100 transition-all duration-700 origin-center"></div>
                                    <div className="absolute inset-0 flex flex-col justify-end p-8 text-white">
                                        <h3 className="text-2xl font-bold mb-2 group-hover:text-green-300 transition-colors duration-300 tracking-tight">
                                            {category.name}
                                        </h3>
                                        <p className="text-sm font-medium text-gray-200 bg-gray-900/50 px-3 py-1 rounded-full">
                                            {category.items}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-20 bg-black">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-16">
                        <div className="space-y-4">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">Featured Products</h2>
                            <p className="text-xl text-gray-300">Handpicked products just for you</p>
                        </div>
                        <button className="flex items-center px-6 py-3 border border-gray-700 text-gray-300 hover:bg-gray-900 hover:text-green-300 hover:border-green-500 rounded-lg transition-all duration-300">
                            View All
                            <ChevronRight className="ml-2 h-4 w-4" />
                        </button>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                name: "Wireless Headphones",
                                price: "$199",
                                originalPrice: "$249",
                                img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=250&fit=crop",
                                rating: 4.8,
                                reviews: 156,
                                badge: "Best Seller",
                            },
                            {
                                name: "Smart Watch",
                                price: "$299",
                                originalPrice: "$399",
                                img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=250&fit=crop",
                                rating: 4.9,
                                reviews: 203,
                                badge: "25% OFF",
                            },
                            {
                                name: "Designer Backpack",
                                price: "$89",
                                originalPrice: "$120",
                                img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=250&fit=crop",
                                rating: 4.7,
                                reviews: 89,
                                badge: "New",
                            },
                            {
                                name: "Coffee Maker",
                                price: "$149",
                                originalPrice: "$199",
                                img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=250&fit=crop",
                                rating: 4.6,
                                reviews: 124,
                                badge: "Limited",
                            },
                        ].map((product, index) => (
                            <div
                                key={index}
                                className="group relative cursor-pointer border border-gray-700 bg-gray-900/70 backdrop-blur-xl rounded-xl shadow-xl hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-500 hover:border-green-500 hover:-translate-y-4 overflow-hidden"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={product.img}
                                        alt={product.name}
                                        className="w-full h-72 object-cover group-hover:scale-115 transition-transform duration-700 ease-out"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <div className="absolute top-4 left-4 px-4 py-1.5 bg-gradient-to-r from-green-500 to-green-400 text-white text-sm font-semibold rounded-full shadow-md transform group-hover:scale-105 transition-transform duration-300">
                                        {product.badge}
                                    </div>
                                    <button className="absolute top-4 right-4 p-2.5 bg-gray-900/90 hover:bg-green-500/90 text-white rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-6 group-hover:translate-x-0 shadow-md hover:shadow-green-400/50">
                                        <Heart className="h-5 w-5" />
                                    </button>
                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-green-500 to-green-400 opacity-0 group-hover:opacity-100 transform scale-x-0 group-hover:scale-x-100 transition-all duration-700 origin-center"></div>
                                </div>
                                <div className="p-6 space-y-5">
                                    <h3 className="font-bold text-xl text-white group-hover:text-green-300 transition-colors duration-300 tracking-tight">
                                        {product.name}
                                    </h3>
                                    <div className="flex items-center space-x-4">
                                        <span className="text-3xl font-extrabold bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
                                            {product.price}
                                        </span>
                                        <span className="text-sm text-gray-400 line-through font-medium">{product.originalPrice}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-1">
                                            {[...Array(5)].map((_, i) => (
                                                <Star
                                                    key={i}
                                                    className={`h-5 w-5 ${i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-500"} transition-colors duration-300 group-hover:text-yellow-300`}
                                                />
                                            ))}
                                            <span className="text-sm text-gray-300 ml-2 font-medium">({product.reviews})</span>
                                        </div>
                                        <span className="text-sm font-semibold text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                                            {product.rating}
                                        </span>
                                    </div>
                                    <button className="w-full py-3.5 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-green-400/40">
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gray-950">
                <div className="container mx-auto px-4">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Why Choose ShopEase?</h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            We provide the best shopping experience with these amazing features
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            {
                                icon: Truck,
                                title: "Free Shipping",
                                description: "Free shipping on all orders over $50. Fast and reliable delivery worldwide.",
                                gradient: "from-blue-500 to-cyan-500",
                            },
                            {
                                icon: Shield,
                                title: "Secure Payment",
                                description: "Your payment information is protected with bank-level security encryption.",
                                gradient: "from-green-500 to-emerald-500",
                            },
                            {
                                icon: RefreshCw,
                                title: "Easy Returns",
                                description: "30-day return policy. No questions asked, hassle-free returns and exchanges.",
                                gradient: "from-orange-500 to-red-500",
                            },
                            {
                                icon: Award,
                                title: "Quality Guarantee",
                                description: "All products are carefully selected and quality tested before shipping.",
                                gradient: "from-purple-500 to-pink-500",
                            },
                        ].map((feature, index) => (
                            <div
                                key={index}
                                className="text-center border border-gray-800 bg-black/50 backdrop-blur-sm rounded-lg shadow-2xl hover:shadow-green-500/20 transition-all duration-300 hover:border-green-500 transform hover:-translate-y-2 p-8 space-y-6 group"
                            >
                                <div
                                    className={`w-20 h-20 bg-gradient-to-r ${feature.gradient} rounded-full flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300`}
                                >
                                    <feature.icon className="h-10 w-10 text-white" />
                                </div>
                                <h3 className="text-xl font-semibold text-white group-hover:text-green-300 transition-colors">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
                                <div className="flex items-center justify-center">
                                    <CheckCircle2 className="h-5 w-5 text-green-400 mr-2" />
                                    <span className="text-sm text-green-400 font-medium">Verified</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-black">
                <div className="container mx-auto px-4">
                    <div className="text-center space-y-4 mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">What Our Customers Say</h2>
                        <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                            Don't just take our word for it - hear from our satisfied customers
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Sarah Johnson",
                                role: "Verified Buyer",
                                content:
                                    "Amazing quality products and super fast delivery! I've been shopping here for months and never disappointed. The customer service is exceptional.",
                                avatar: "https://images.unsplash.com/photo-1494790108755-2616b332c88c?w=60&h=60&fit=crop&crop=face",
                                rating: 5,
                            },
                            {
                                name: "Mike Chen",
                                role: "Verified Buyer",
                                content:
                                    "Great customer service and competitive prices. The return process was smooth when I needed to exchange an item. Highly recommend this store!",
                                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
                                rating: 5,
                            },
                            {
                                name: "Emily Davis",
                                role: "Verified Buyer",
                                content:
                                    "Love the variety of products available. Found everything I needed in one place. The packaging is beautiful and shipping is always fast.",
                                avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
                                rating: 5,
                            },
                        ].map((testimonial, index) => (
                            <div
                                key={index}
                                className="border border-gray-800 bg-gray-950/50 backdrop-blur-sm rounded-lg shadow-2xl hover:shadow-green-500/20 transition-all duration-300 hover:border-green-500 transform hover:-translate-y-2 p-8 space-y-6 group"
                            >
                                <div className="flex items-center space-x-1">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-300 italic text-lg leading-relaxed">"{testimonial.content}"</p>
                                <div className="flex items-center space-x-4">
                                    <img
                                        src={testimonial.avatar}
                                        alt={testimonial.name}
                                        className="w-15 h-15 rounded-full border-2 border-gray-700 group-hover:border-green-500 transition-colors"
                                    />
                                    <div>
                                        <div className="font-semibold text-white group-hover:text-green-300 transition-colors">
                                            {testimonial.name}
                                        </div>
                                        <div className="text-sm text-gray-400 flex items-center">
                                            <CheckCircle2 className="h-3 w-3 text-green-500 mr-1" />
                                            {testimonial.role}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="py-20 bg-gray-950">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-2xl mx-auto space-y-8">
                        <div className="space-y-6">
                            <h2 className="text-3xl md:text-4xl font-bold text-white">Stay Updated</h2>
                            <p className="text-xl text-gray-300 leading-relaxed">
                                Subscribe to our newsletter and be the first to know about new products, exclusive offers, and special
                                discounts.
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex-1 px-4 py-3 bg-black border border-gray-700 rounded-lg text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                            />
                            <button className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-400 hover:from-green-600 hover:to-green-500 text-white rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg">
                                Subscribe
                            </button>
                        </div>
                        <p className="text-sm text-gray-400">Join 50,000+ subscribers. No spam, unsubscribe at any time.</p>
                    </div>
                </div>
            </section>
        </main>
    )
}

export default Home