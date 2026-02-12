'use client';

export default function SpecsGrid() {
    const specs = [
        { label: "Engine", value: "8.0L W16" },
        { label: "Power Output", value: "1,103 kW / 1,500 HP" },
        { label: "Max Torque", value: "1,600 Nm" },
        { label: "Transmission", value: "7-Speed DSG" },
        { label: "Top Speed", value: "420 km/h (limited)" },
        { label: "Acceleration 0-100", value: "2.4 sec" },
        { label: "Acceleration 0-200", value: "6.1 sec" },
        { label: "Acceleration 0-300", value: "13.1 sec" },
        { label: "Fuel Consumption", value: "22.5 l/100km" },
        { label: "CO2 Emissions", value: "516 g/km" },
        { label: "Fuel Capacity", value: "100 Liters" },
        { label: "Curb Weight", value: "1,996 kg" },
    ];

    return (
        <section className="bg-bugatti-dark py-24 px-6 relative overflow-hidden border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-orbitron text-white mb-16 tracking-tighter text-center">
                    TECHNICAL <span className="text-bugatti-gold">SPECIFICATIONS</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
                    {specs.map((spec, i) => (
                        <div key={i} className="bg-bugatti-black p-8 group hover:bg-white/5 transition-colors duration-300">
                            <p className="text-bugatti-gold text-xs uppercase tracking-widest mb-2 font-rajdhani">{spec.label}</p>
                            <p className="text-white text-xl font-medium font-rajdhani">{spec.value}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
