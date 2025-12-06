import React from 'react';

const Mission = () => {
    return (
        <section id="about" className="py-20 bg-bgOffWhite dark:bg-gray-800 transition-colors duration-300">
            <div className="max-w-[1200px] mx-auto px-8">
                <h2 className="text-4xl font-bold text-center text-primary dark:text-primary mb-12 relative inline-block left-1/2 -translate-x-1/2 after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-16 after:h-1 after:bg-accent after:rounded-sm">
                    Our Mission
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
                    <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <i className="fas fa-heartbeat text-5xl text-accent mb-4"></i>
                        <h3 className="text-xl font-bold mb-2 text-primary dark:text-white">Early Detection</h3>
                        <p className="text-gray-600 dark:text-gray-300">Promoting regular screenings and recognizing early warning signs to save lives.</p>
                    </div>

                    <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <i className="fas fa-hands-helping text-5xl text-secondary mb-4"></i>
                        <h3 className="text-xl font-bold mb-2 text-primary dark:text-white">Support Community</h3>
                        <p className="text-gray-600 dark:text-gray-300">Building a network of care for patients, survivors, and families navigating the journey.</p>
                    </div>

                    <div className="text-center p-8 bg-white dark:bg-gray-700 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
                        <i className="fas fa-lightbulb text-5xl text-primary mb-4"></i>
                        <h3 className="text-xl font-bold mb-2 text-primary dark:text-white">Education</h3>
                        <p className="text-gray-600 dark:text-gray-300">Empowering everyone with the knowledge to reduce risk and make informed health decisions.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Mission;
