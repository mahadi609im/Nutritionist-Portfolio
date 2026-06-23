const AboutSection = () => {
  return (
    <section className="py-20 md:py-32 w-full bg-(--color-base-200)">
      <div className="custom-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Asymmetrical Images */}
        <div className="lg:col-span-5 relative h-[400px] md:h-[500px] w-full">
          <div className="absolute top-0 left-0 w-[60%] h-[75%] rounded-[2rem] overflow-hidden rotate-[-3deg] border-4 border-base-100 shadow-2xl">
            <img
              src="https://demo.zaderonstudio.com/nutrelia/wp-content/uploads/sites/85/2026/03/young-woman-video-blogger-cooking-at-the-kitchen-a-2026-01-09-12-23-47-utc-768x511.jpg"
              alt="Nutrition"
              className="w-full h-full object-cover scale-110"
            />
          </div>
          <div className="absolute bottom-0 right-0 md:right-8 w-[55%] h-[65%] rounded-[2rem] overflow-hidden rotate-[3deg] border-4 border-base-100 shadow-2xl">
            <img
              src="https://demo.zaderonstudio.com/nutrelia/wp-content/uploads/sites/85/2026/03/fresh-bell-pepper-holding-by-hand-in-sun-light-2026-01-09-10-35-00-utc-768x511.jpg"
              alt="Healthy Food"
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="lg:col-span-7 flex flex-col justify-center h-full">
          <div className="mb-6">
            <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-[10px] uppercase tracking-[0.2em] font-bold">
              Our Vision
            </span>
          </div>

          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-black uppercase leading-[0.9] tracking-tighter mb-8 md:mb-10">
            Beyond the <br />
            <span className="italic font-light text-text-muted">
              Standard Plate.
            </span>
          </h2>

          <div className="space-y-6 md:space-y-8 max-w-xl">
            <p className="text-lg md:text-xl leading-relaxed text-white/80">
              We believe nutrition is the silent language of your body. Instead
              of generic advice, we decode your needs into a personalized
              roadmap for vitality.
            </p>

            <p className="text-sm md:text-base leading-relaxed text-text-muted border-l-2 border-primary pl-6">
              Our mission is to empower you with the clarity to make choices
              that don't just fuel your day, but define your long-term wellness
              legacy. No shortcuts, just science and intentional living.
            </p>
          </div>

          <div className="mt-10 md:mt-12">
            <a
              href="#"
              className="inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold hover:text-primary transition-colors"
            >
              Explore Our Methodology <span>—</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
