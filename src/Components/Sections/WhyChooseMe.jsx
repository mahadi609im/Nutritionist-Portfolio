const WhyChooseMe = () => {
  const features = [
    {
      title: 'Science-Based',
      desc: 'Grounding every strategy in clinical research and metabolic science for verifiable, safe health results.',
    },
    {
      title: 'Personalized',
      desc: 'No generic templates. Your nutrition is mapped to your specific physiology, lifestyle, and unique health data.',
    },
    {
      title: 'Sustainable',
      desc: 'We build systems that fit your life, eliminating the "diet culture" struggle for long-term vitality.',
    },
  ];

  return (
    <section className="py-24 w-full bg-(--color-base-200)">
      <div className="custom-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 items-start">
          {/* Left: Sticky Heading */}
          <div className="md:col-span-4 md:sticky md:top-32 self-start">
            <h2 className="text-[clamp(3rem,8vw,6rem)] font-bold leading-[0.9] uppercase tracking-tighter">
              Why <br />
              <span className="text-white/20">Choose</span>{' '}
              <br className="hidden md:block" />
              Me?
            </h2>
          </div>

          {/* Right: Content */}
          <div className="md:col-span-8 flex flex-col gap-12">
            {features.map((item, index) => (
              <div key={index} className="group relative">
                <div className="text-[2rem] font-bold text-color-primary mb-4 text-(--color-base-200)">
                  0{index + 1}.
                </div>

                {/* Content Box */}
                <div className="relative pl-0 md:pl-0">
                  <h3 className="text-3xl md:text-4xl font-bold mb-6 tracking-tight group-hover:text-color-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-lg text-color-text-muted leading-relaxed max-w-lg">
                    {item.desc}
                  </p>
                </div>

                {/* Decorative Bottom Line */}
                <div className="mt-12 w-full h-px bg-white/10 relative overflow-hidden">
                  <div className="absolute top-0 left-0 h-full w-0 bg-color-primary group-hover:w-full transition-all duration-700 ease-in-out"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseMe;
