'use client';

import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface ExperienceProps {
    scrollYProgress: MotionValue<number>;
}

export default function Experience({ scrollYProgress }: ExperienceProps) {
    // Phase 1: Hero (0% - 33%)
    const heroOpacity = useTransform(scrollYProgress, [0, 0.25, 0.33], [1, 1, 0]);
    const heroY = useTransform(scrollYProgress, [0, 0.25, 0.33], [0, 0, -50]);
    const heroScale = useTransform(scrollYProgress, [0, 0.25], [1, 0.9]);

    // Phase 2: Design (33% - 66%)
    const designOpacity = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [0, 1, 1, 0]);
    const designY = useTransform(scrollYProgress, [0.33, 0.4, 0.6, 0.66], [50, 0, 0, -50]);

    // Phase 3: Engine (66% - 100%)
    const engineOpacity = useTransform(scrollYProgress, [0.66, 0.75, 0.95], [0, 1, 1]);
    const engineY = useTransform(scrollYProgress, [0.66, 0.75, 0.95], [50, 0, 0]);

    return (
        <div className="fixed top-0 left-0 w-full h-screen pointer-events-none z-10 flex flex-col justify-center items-center">

            {/* PHASE 1: HERO */}
            <motion.div
                style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
                className="absolute w-full h-full flex flex-col items-center justify-center text-center p-4"
            >
                <h1 className="text-6xl md:text-9xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 font-orbitron tracking-tighter mb-4">
                    BUGATTI CHIRON
                </h1>
                <div className="flex items-center space-x-4 mb-8">
                    <span className="text-bugatti-gold text-xl font-rajdhani tracking-widest border border-bugatti-gold/30 px-3 py-1 rounded-sm">
                        €3,000,000
                    </span>
                    <span className="text-gray-400 font-rajdhani tracking-wide uppercase text-sm">
                        Hyper Sport
                    </span>
                </div>
                <p className="text-lg md:text-xl text-gray-300 max-w-lg font-light tracking-wide mb-10">
                    “The Pinnacle of Hypercar Engineering”
                </p>
                <button className="pointer-events-auto px-8 py-3 bg-bugatti-gold text-black font-bold tracking-widest hover:bg-white transition-all duration-300 clip-path-polygon">
                    INQUIRE NOW
                </button>
            </motion.div>

            {/* PHASE 2: DESIGN */}
            <motion.div
                style={{ opacity: designOpacity, y: designY }}
                className="absolute w-full h-full flex flex-col items-center justify-center p-8 pointer-events-none"
            >
                <div className="max-w-4xl w-full flex flex-col md:flex-row items-center justify-between">
                    <div className="md:w-1/2 text-left mb-8 md:mb-0">
                        <h2 className="text-4xl md:text-6xl text-white font-orbitron mb-6 border-l-4 border-bugatti-gold pl-6">
                            PURE<br />DESIGN
                        </h2>
                        <p className="text-gray-300 text-lg md:text-xl leading-relaxed font-rajdhani max-w-md border-l border-white/10 pl-6 py-4 backdrop-blur-sm bg-black/20">
                            Sculpted carbon-fiber bodywork, signature C-line silhouette, active aerodynamics and handcrafted luxury interior. Every surface engineered for speed and elegance.
                        </p>
                    </div>
                    {/* Can add decorative HUD elements here */}
                    <div className="hidden md:block w-64 h-64 border border-white/10 rounded-full animate-spin-slow opacity-20"></div>
                </div>
            </motion.div>

            {/* PHASE 3: POWERTRAIN */}
            <motion.div
                style={{ opacity: engineOpacity, y: engineY }}
                className="absolute w-full h-full flex items-center justify-end p-8 md:pr-24 pointer-events-none"
            >
                <div className="text-right">
                    <h2 className="text-4xl md:text-6xl text-white font-orbitron mb-8 border-r-4 border-bugatti-gold pr-6">
                        POWERTRAIN
                    </h2>
                    <div className="space-y-6 font-rajdhani text-gray-200">
                        <div className="flex flex-col items-end">
                            <span className="text-sm text-bugatti-gold uppercase tracking-widest">Engine</span>
                            <span className="text-3xl md:text-4xl font-bold">8.0L W16</span>
                            <span className="text-xs text-gray-500 uppercase">Quad-Turbocharged</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-sm text-bugatti-gold uppercase tracking-widest">Power</span>
                            <span className="text-3xl md:text-4xl font-bold">1,500 HP</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-sm text-bugatti-gold uppercase tracking-widest">Top Speed</span>
                            <span className="text-3xl md:text-4xl font-bold">420 km/h</span>
                        </div>
                        <div className="flex flex-col items-end">
                            <span className="text-sm text-bugatti-gold uppercase tracking-widest">0 – 100 km/h</span>
                            <span className="text-3xl md:text-4xl font-bold">2.4s</span>
                        </div>
                    </div>
                </div>
            </motion.div>

        </div>
    );
}
