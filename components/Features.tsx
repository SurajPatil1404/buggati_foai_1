'use client';

export default function Features() {
    const features = [
        {
            title: "Aerodynamics",
            desc: "Every line of the Chiron is designed for speed. The signature C-bar not only defines the profile but channels air to the massive W16 engine.",
        },
        {
            title: "Cockpit",
            desc: "A symphony of leather, carbon fiber and aluminum. The minimalist dashboard features high-resolution analog dials, focusing the driver on the road.",
        },
        {
            title: "Chassis",
            desc: "Built around a carbon-fiber monocoque with exceptional rigidity. The adaptive chassis adjusts specifically for handling, top speed, or comfort.",
        },
    ];

    return (
        <section className="bg-bugatti-black py-24 px-6 border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {features.map((f, i) => (
                        <div key={i} className="group">
                            <h3 className="text-2xl font-orbitron text-white mb-4 border-l-2 border-bugatti-gold pl-4 group-hover:pl-6 transition-all duration-300">
                                {f.title}
                            </h3>
                            <p className="text-gray-400 font-rajdhani leading-relaxed">
                                {f.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
