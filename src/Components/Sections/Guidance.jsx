const GuidanceSection = () => {
  const features = [
    {
      title: 'Evidence-Based Approach',
      desc: 'Scientific methods tailored to your physiology.',
    },
    {
      title: 'Sustainable Results',
      desc: 'Lifestyle changes meant to last a lifetime.',
    },
    {
      title: 'Personalized Strategies',
      desc: 'Nutrition plans designed specifically for you.',
    },
    {
      title: 'Ongoing Support',
      desc: 'Constant guidance throughout your journey.',
    },
  ];

  return (
    <section className="py-24 w-full relative overflow-hidden">
      {/* Decorative Background Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      ></div>

      <div className="custom-container">
        <h2 className="text-center text-[clamp(2rem,5vw,4rem)] font-bold uppercase tracking-tighter mb-20">
          Guidance Designed for <br />
          <span className="text-color-primary">Lasting Wellness</span>
        </h2>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-center">
          {/* Left Side Features */}
          <div className="space-y-8">
            {features.slice(0, 2).map((f, i) => (
              <div
                key={i}
                className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:border-color-primary transition-colors"
              >
                <h4 className="font-bold mb-2">{f.title}</h4>
                <p className="text-white/50 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Center Image */}
          <div className="block relative">
            <div className="relative w-full aspect-[3/4] rounded-[2rem] overflow-hidden border-4 border-white/5">
              <img
                src="https://images.unsplash.com/photo-1675270970983-37a3889e8d29?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Guidance"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
            </div>
          </div>

          {/* Right Side Features */}
          <div className="space-y-8">
            {features.slice(2, 4).map((f, i) => (
              <div
                key={i}
                className="p-6 bg-white/[0.02] border border-white/5 rounded-2xl hover:border-color-primary transition-colors"
              >
                <h4 className="font-bold mb-2">{f.title}</h4>
                <p className="text-white/50 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default GuidanceSection;
