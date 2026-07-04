import { useState, useEffect } from "react";
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";


const Hero = () => {
    const slides = [hero1, hero2, ];
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) =>
                prev === slides.length - 1 ? 0 : prev + 1
            );
        }, 3000);

        return () => clearInterval(interval);
    }, [slides.length]);

    return (
        <section className="relative w-full   overflow-hidden">
            {/* Slider */}
            <div
                className="flex h-full transition-transform duration-700 ease-in-out"
                style={{
                    transform: `translateX(-${current * 100}%)`,
                }} >
                {slides.map((slide, index) => (
                    <img
                        key={index}
                        src={slide}
                        className="w-full h-full  object-cover"
                    />
                ))}
            </div>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={` h-1 md:h-3 w-1 md:w-3 rounded-full transition-all ${current === index ? "bg-white w-3 md:w-8" : "bg-white/50"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
};

export default Hero;