import React from 'react';
import banner from '../assets/banner.png';

const Hero = () => {
    return (
        <section id="home" className="relative h-screen flex items-center mt-0 overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0">
                <img src={banner} alt="Banner" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-white/10 dark:from-gray-900/95 dark:via-gray-900/80 dark:to-gray-900/40"></div>
            </div>

            <div className="max-w-[1200px] mx-auto px-8 relative z-10 w-full">
                <div className="max-w-[600px] animate-slideInLeft">
                    <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent mb-4">
                        Together We Can <br />Beat Cancer
                    </h1>
                    <p className="text-xl mt-4 text-gray-600 dark:text-gray-300">
                        Raising awareness, providing support, and spreading hope. You are never alone in this fight.
                    </p>
                    <div className="flex gap-4 mt-8">
                        <a href="#contact" className="px-10 py-4 bg-primary text-white rounded-full font-semibold shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300">
                            Get Involved
                        </a>
                        <a href="#about" className="px-10 py-4 bg-transparent text-primary border-2 border-primary rounded-full font-semibold hover:-translate-y-1 hover:bg-primary/5 transition-all duration-300 dark:text-white dark:border-white dark:hover:bg-white/10">
                            Learn More
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
