export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md py-8 sm:py-12 relative z-10 w-full mt-20">
            <div className="container mx-auto px-4 sm:px-6 max-w-7xl flex flex-col items-center gap-4 md:flex-row md:justify-between">
                <div className="text-gray-400 text-sm sm:text-base text-center md:text-left">
                    &copy; {new Date().getFullYear()} Dhruvi Bhensdadia. All Rights Reserved.
                </div>
                <div className="flex gap-4 sm:gap-6">
                    <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors text-sm sm:text-base">LinkedIn</a>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors text-sm sm:text-base">GitHub</a>
                    <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors text-sm sm:text-base">Instagram</a>
                </div>
            </div>
        </footer>
    );
}
