const ServicesHighlights = () => {
  const services = [
    { title: 'Weight Management', tag: 'Transformation' },
    { title: 'Clinical Nutrition', tag: 'Therapy' },
    { title: 'Pediatric Care', tag: 'Development' },
    { title: 'Wellness Planning', tag: 'Lifestyle' },
  ];

  return (
    <section className="py-16 md:py-32 w-full overflow-hidden bg-(--color-base-200)">
      <div className="custom-container">
        {/* Header - মোবাইল ও ডেস্কটপ স্পেসিং অপ্টিমাইজড */}
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-start md:items-end gap-8 md:gap-12">
          <div className="space-y-1">
            <span className="text-[10px] uppercase tracking-[0.3em] text-color-primary font-bold">
              Our Domains
            </span>
            <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.9] tracking-tighter uppercase">
              Areas of <br />
              <span className="text-white/20">Expertise</span>
            </h2>
          </div>

          <div className="max-w-xs flex items-start gap-4 border-t border-white/10 pt-6">
            <div className="w-1 h-10 bg-color-primary shrink-0"></div>
            <p className="text-base text-color-text-muted leading-relaxed">
              Evidence-based clinical strategies for metabolic restoration and
              holistic health management.
            </p>
          </div>
        </div>

        {/* Responsive Grid - গ্যাপ ও প্যাডিং অ্যাডজাস্ট করা */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((item, index) => {
            const borderStyles = [
              'rounded-[2rem_0.5rem_2rem_0.5rem]',
              'rounded-[0.5rem_2rem_0.5rem_2rem]',
              'rounded-[1.5rem_1.5rem_0.5rem_0.5rem]',
              'rounded-[0.5rem_0.5rem_1.5rem_1.5rem]',
            ];

            return (
              <div
                key={index}
                className={`${borderStyles[index % 4]} min-h-[200px] p-6 flex flex-col justify-between glass-card border border-white/10 hover:border-color-primary transition-all duration-500 group cursor-default`}
              >
                <div className="flex justify-between items-start">
                  <div className="text-color-primary/40 text-2xl font-bold">
                    0{index + 1}
                  </div>
                  <div className="w-2 h-2 rounded-full bg-color-primary/50 group-hover:bg-color-primary transition-colors"></div>
                </div>

                <div className="space-y-2 mt-6">
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/30">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-bold leading-tight group-hover:text-color-primary transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesHighlights;
