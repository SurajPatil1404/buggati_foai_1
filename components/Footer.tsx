'use client';

export default function Footer() {
    return (
        <footer className="bg-bugatti-dark border-t border-white/10 pt-20 pb-10 px-6">
            <div className="max-w-7xl mx-auto flex flex-col items-center">
                <div className="text-4xl font-bold tracking-widest text-white font-orbitron mb-12">
                    BUGATTI
                </div>

                <div className="flex space-x-8 mb-12 text-sm tracking-widest uppercase text-gray-500 font-rajdhani">
                    <a href="#" className="hover:text-bugatti-gold transition-colors">Data Protection</a>
                    <a href="#" className="hover:text-bugatti-gold transition-colors">Legal Notice</a>
                    <a href="#" className="hover:text-bugatti-gold transition-colors">Code of Conduct</a>
                    <a href="#" className="hover:text-bugatti-gold transition-colors">Contact</a>
                </div>

                <div className="text-center text-xs text-gray-700 font-rajdhani tracking-wider">
                    &copy; {new Date().getFullYear()} BUGATTI AUTOMOBILES S.A.S.
                    <br className="md:hidden" />
                    ALL RIGHTS RESERVED.
                </div>
            </div>
        </footer>
    );
}
