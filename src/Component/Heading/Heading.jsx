
const Heading = () => {
    return (
        <div>

            <header className="relative bg-gray-900 text-white py-20 px-6 overflow-hidden">
                {/* Glow background */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute -top-32 -left-32 w-96 h-96 bg-gradient-to-r from-purple-600 via-cyan-400 to-amber-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-cyan-400 via-purple-600 to-amber-400 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                </div>

                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-cyan-400 to-amber-400 text-5xl md:text-6xl font-extrabold tracking-tight">
                        Shop the Future
                    </h1>
                    <p className="mt-4 text-gray-300 text-lg md:text-xl">
                        Discover bold styles, smart gadgets, and deals you’ll love.
                    </p>
                    <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#products"
                            className="px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-400 text-white font-semibold shadow-lg hover:scale-105 transition"
                        >
                            Explore Products
                        </a>
                        <a
                            href="#deals"
                            className="px-6 py-3 rounded-full border border-white/20 bg-white/10 backdrop-blur text-white font-semibold hover:scale-105 transition"
                        >
                            Today’s Deals
                        </a>
                    </div>
                </div>
            </header>

        </div>
    );
};

export default Heading;