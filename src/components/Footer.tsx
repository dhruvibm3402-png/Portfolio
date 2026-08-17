export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/50 backdrop-blur-md py-12 relative z-10 w-full mt-20">
            <div className="container mx-auto px-6 max-w-7xl flex flex-col md:flex-row items-center justify-between">
                <div className="text-gray-400 mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} Dhruvi Bhensdadia. All Rights Reserved.
                </div>
                <div className="flex gap-4">
                    <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">LinkedIn</a>
                    <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">GitHub</a>
                    <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Instagram</a>
                </div>
            </div>
        </footer>
    );
}
