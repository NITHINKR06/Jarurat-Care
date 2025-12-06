import React, { useState } from 'react';

const ContactForm = () => {
    const [btnText, setBtnText] = useState('Send Message');
    const [btnColor, setBtnColor] = useState('bg-primary');

    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const name = formData.get('name');

        // Visual feedback
        setBtnText('Message Sent!');
        setBtnColor('bg-green-600');

        alert(`Thank you, ${name}! Your message has been received. We will get back to you shortly.`);

        e.target.reset();

        setTimeout(() => {
            setBtnText('Send Message');
            setBtnColor('bg-primary');
        }, 3000);
    };

    return (
        <section id="contact" className="py-20 bg-gradient-to-br from-[#fdfbfd] to-[#f4f7f6] dark:from-gray-800 dark:to-gray-900 transition-colors duration-300">
            <div className="max-w-[1200px] mx-auto px-8">
                <h2 className="text-4xl font-bold text-center text-primary dark:text-primary mb-12 relative inline-block left-1/2 -translate-x-1/2 after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-16 after:h-1 after:bg-accent after:rounded-sm">
                    Contact Us
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="text-gray-700 dark:text-gray-300">
                        <h3 className="text-2xl font-bold mb-4 text-primary dark:text-white">Get in Touch</h3>
                        <p className="text-lg mb-8">Whether you need support, want to volunteer, or just have a question, we are here for you.</p>

                        <div className="space-y-4">
                            <p className="flex items-center gap-4"><i className="fas fa-map-marker-alt text-primary w-6"></i> 123 Hope Avenue, Wellness City</p>
                            <p className="flex items-center gap-4"><i className="fas fa-phone text-primary w-6"></i> (555) 123-4567</p>
                            <p className="flex items-center gap-4"><i className="fas fa-envelope text-primary w-6"></i> support@hopeconnect.org</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="bg-white dark:bg-gray-700 p-10 rounded-3xl shadow-lg transition-colors duration-300">
                        <div className="mb-6">
                            <label htmlFor="name" className="block text-darkText dark:text-gray-200 font-medium mb-2">Full Name</label>
                            <input type="text" id="name" name="name" placeholder="John Doe" required className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:border-primary transition-colors" />
                        </div>

                        <div className="mb-6">
                            <label htmlFor="email" className="block text-darkText dark:text-gray-200 font-medium mb-2">Email Address</label>
                            <input type="email" id="email" name="email" placeholder="john@example.com" required className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:border-primary transition-colors" />
                        </div>

                        <div className="mb-6">
                            <label htmlFor="message" className="block text-darkText dark:text-gray-200 font-medium mb-2">Message</label>
                            <textarea id="message" name="message" rows="5" placeholder="How can we help?" required className="w-full p-4 border-2 border-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-xl focus:outline-none focus:border-primary transition-colors resize-none"></textarea>
                        </div>

                        <button type="submit" className={`w-full py-4 ${btnColor} text-white rounded-full font-semibold shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300`}>
                            {btnText}
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ContactForm;
