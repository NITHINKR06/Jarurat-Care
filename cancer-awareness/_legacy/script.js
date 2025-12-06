document.addEventListener('DOMContentLoaded', () => {
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const newQuoteBtn = document.getElementById('new-quote-btn');
    const contactForm = document.getElementById('contact-form');

    // Inspirational quotes fallback in case API fails or for initial load
    const fallbackQuotes = [
        { text: "Hope is the thing with feathers that perches in the soul - and sings the tune without the words - and never stops at all.", author: "Emily Dickinson" },
        { text: "Courage is not the absence of fear, but rather the judgment that something else is more important than fear.", author: "Ambrose Redmoon" },
        { text: "Once you choose hope, anything’s possible.", author: "Christopher Reeve" },
        { text: "The human spirit is stronger than anything that can happen to it.", author: "C.C. Scott" }
    ];

    async function fetchQuote() {
        // Show loading state
        quoteText.style.opacity = 0;
        quoteAuthor.style.opacity = 0;

        try {
            // Using a free quotes API
            const response = await fetch('https://dummyjson.com/quotes/random');

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();

            // Artificial delay to allow fade out
            setTimeout(() => {
                updateQuote(data.quote, data.author);
            }, 300);

        } catch (error) {
            console.log("Using fallback quote due to API error:", error);
            // Pick a random fallback quote
            const randomQuote = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
            setTimeout(() => {
                updateQuote(randomQuote.text, randomQuote.author);
            }, 300);
        }
    }

    function updateQuote(text, author) {
        quoteText.textContent = `"${text}"`;
        quoteAuthor.textContent = `- ${author}`;

        // Fade in
        quoteText.style.opacity = 1;
        quoteAuthor.style.opacity = 1;
    }

    // Initial fetch
    fetchQuote();

    // Event Listeners
    newQuoteBtn.addEventListener('click', fetchQuote);

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(contactForm);
        const name = formData.get('name');

        // Simple visual feedback
        const btn = contactForm.querySelector('button');
        const originalText = btn.textContent;

        btn.textContent = 'Message Sent!';
        btn.style.backgroundColor = '#27ae60';

        alert(`Thank you, ${name}! Your message has been received. We will get back to you shortly.`);

        contactForm.reset();

        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.backgroundColor = '';
        }, 3000);
    });

    // Smooth scroll for anchors
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
