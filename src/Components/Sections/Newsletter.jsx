const Newsletter = () => {
  return (
    <section className="py-32 w-full relative overflow-hidden bg-black/5">
      {/* SVG Iconic Background */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        {/* Leaf Icon */}
        <svg
          className="absolute top-10 left-5 w-48 h-48 opacity-[0.05] rotate-12"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8,20C19,20 22,3 22,3C21,5 14,5.25 9,6.25C4,7.25 2,11.5 2,13.5C2,15.5 3.75,17.25 3.75,17.25C7,8 17,8 17,8Z" />
        </svg>
        {/* Apple/Fruit Icon */}
        <svg
          className="absolute bottom-10 right-5 w-64 h-64 opacity-[0.05] -rotate-12"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12,2C17.5,2 22,6.5 22,12C22,17.5 17.5,22 12,22C6.5,22 2,17.5 2,12C2,6.5 6.5,2 12,2M12,4C9.24,4 7,6.24 7,9C7,11.76 9.24,14 12,14C14.76,14 17,11.76 17,9C17,6.24 14.76,4 12,4Z" />
        </svg>
      </div>

      <div className="custom-container relative">
        <div className="border border-white/10 rounded-[2.5rem] p-12 md:p-20 flex flex-col items-center text-center bg-white/[0.03] backdrop-blur-md">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-color-primary mb-6">
            Get Started
          </span>

          <h2 className="text-[clamp(2.5rem,6vw,4.5rem)] font-bold uppercase leading-[0.95] tracking-tighter mb-8 max-w-3xl">
            Ready to <br />
            <span className="text-white/20">Transform Your Health?</span>
          </h2>

          <p className="text-white/50 text-lg max-w-lg mb-12 leading-relaxed">
            Let's start your journey to a balanced, sustainable, and healthier
            lifestyle today. Book a consultation now.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <a
              href="tel:0666787822"
              className="px-8 py-4 border border-white/10 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-color-primary hover:text-(--color-primary) hover:border-color-primary transition-all duration-300"
            >
              Book Appointment
            </a>
            <a
              href="https://wa.me/01854190604"
              target="_blank"
              rel="noreferrer"
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-all duration-300"
            >
              Or WhatsApp Us →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
