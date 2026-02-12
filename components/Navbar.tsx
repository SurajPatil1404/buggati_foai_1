'use client';

import Link from 'next/link';

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4 flex justify-between items-center backdrop-blur-md bg-black/10 border-b border-white/10">
            <div className="text-2xl font-bold tracking-widest text-white font-orbitron">
                BUGATTI
            </div>
            <div className="hidden md:flex space-x-8 text-sm tracking-widest uppercase text-gray-300 font-rajdhani">
                <Link href="#" className="hover:text-bugatti-gold transition-colors">Models</Link>
                <Link href="#" className="hover:text-bugatti-gold transition-colors">Brand</Link>
                <Link href="#" className="hover:text-bugatti-gold transition-colors">Ownership</Link>
                <Link href="#" className="hover:text-bugatti-gold transition-colors">Store</Link>
            </div>
            <button className="px-6 py-2 border border-bugatti-gold text-bugatti-gold hover:bg-bugatti-gold hover:text-black transition-all duration-300 tracking-wider text-sm font-rajdhani">
                INQUIRE
            </button>
        </nav>
    );
}
