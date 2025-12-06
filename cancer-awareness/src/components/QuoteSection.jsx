import React, { useState, useEffect } from 'react';

const QuoteSection = () => {
    const [quote, setQuote] = useState({ text: "Loading inspiration...", author: "" });
    const [loading, setLoading] = useState(true);

    // Fallback quotes
    const fallbackQuotes = [
        { text: "Hope is the thing with feathers that perches in the soul - and sings the tune without the words - and never stops at all.", author: "Emily Dickinson" },
        { text: "Courage is not the absence of fear, but rather the judgment that something else is more important than fear.", author: "Ambrose Redmoon" },
        { text: "Once you choose hope, anything’s possible.", author: "Christopher Reeve" },
        { text: "The human spirit is stronger than anything that can happen to it.", author: "C.C. Scott" }
    ];

    const fetchQuote = async () => {
        setLoading(true);
        try {
            const response = await fetch('https://dummyjson.com/quotes/random');
            if (!response.ok) throw new Error('Network error');
            const data = await response.json();

            // Artificial delay for smooth transition (optional)
            setTimeout(() => {
                setQuote({ text: data.quote, author: data.author });
                setLoading(false);
            }, 300);
        } catch (error) {
            console.log("Using fallback quote:", error);
            const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
            setTimeout(() => {
                setQuote(randomQuote);
                setLoading(false);
            }, 300);
        }
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    return (
        <section id="quotes" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300 text-center">
            <div className="max-w-[1200px] mx-auto px-8">
                <h2 className="text-4xl font-bold text-center text-primary dark:text-primary mb-12 relative inline-block left-1/2 -translate-x-1/2 after:content-[''] after:absolute after:-bottom-2 after:left-0 after:w-16 after:h-1 after:bg-accent after:rounded-sm">
                    Daily Inspiration
                </h2>

                <div className="relative bg-bgOffWhite dark:bg-gray-800 p-12 rounded-3xl shadow-lg max-w-[800px] mx-auto transition-colors duration-300">
                    <i className="fas fa-quote-left text-4xl text-primary opacity-20 absolute top-5 left-5"></i>

                    <div className={`transition-opacity duration-500 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                        <p className="text-2xl italic text-darkText dark:text-gray-200 mb-6">"{quote.text}"</p>
                        <p className="font-semibold text-secondary text-lg">- {quote.author}</p>
                    </div>

                    <button
                        onClick={fetchQuote}
                        className="mt-8 px-8 py-3 bg-secondary text-white rounded-full font-semibold shadow-md hover:bg-teal-500 hover:shadow-lg transition-all duration-300"
                    >
                        Get New Quote
                    </button>
                </div>
            </div>
        </section>
    );
};

export default QuoteSection;
