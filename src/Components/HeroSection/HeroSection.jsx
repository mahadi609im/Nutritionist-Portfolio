const HeroSection = () => {
  return (
    <div className="w-full min-h-screen flex flex-col justify-center overflow-hidden py-12 md:py-20 relative bg-(--color-base-100)">
      {/* Background Typography */}
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none">
        <h2 className="text-[18vw] font-bold text-(--color-primary)/5 select-none z-0 tracking-tighter">
          NUTRITION
        </h2>
      </div>

      <div className="custom-container relative z-10 w-full flex flex-col lg:flex-row items-center justify-between gap-16 md:gap-24 px-6">
        {/* Left Side: Content */}
        <div className="w-full lg:w-1/2">
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold text-white leading-[0.9] tracking-tighter">
            EAT <br />
            <span
              className="text-transparent"
              style={{ WebkitTextStroke: '2px var(--color-primary)' }}
            >
              SMART
            </span>
          </h1>

          <p className="mt-8 text-lg md:text-xl text-gray-400 max-w-lg leading-relaxed">
            Science-backed, personalized nutrition plans to optimize your
            metabolic health, weight management, and clinical conditions.
          </p>

          {/* Button Container */}
          <div className="mt-12 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <button className="bg-(--color-primary) text-black hover:bg-(--color-primary)/90 px-8 py-4 rounded-full font-bold w-full sm:w-auto hover:scale-105 transition-all text-center">
              Book Appointment
            </button>
            <button className="text-white border-b-2 border-white/20 hover:border-(--color-primary) transition-all font-semibold py-2">
              Read My Bio
            </button>
          </div>
        </div>

        {/* Right Side: Multi-Image Layout */}
        <div className="w-full lg:w-auto grid grid-cols-2 gap-4">
          <div className="col-span-1 row-span-2 aspect-[3/4] w-full max-w-[250px] rounded-4xl overflow-hidden border border-(--color-border-light) shadow-[0_0_50px_rgba(50,255,126,0.1)]">
            <img
              src="https://images.unsplash.com/photo-1675270745543-883eae091a5c?auto=format&fit=crop&w=600"
              className="w-full h-full object-cover"
              alt="Profile"
            />
          </div>

          <div className="aspect-square w-full max-w-[180px] rounded-[2rem] overflow-hidden border border-(--color-border-light)">
            <img
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=400"
              className="w-full h-full object-cover"
              alt="Clinic"
            />
          </div>
          <div className="aspect-square w-full max-w-[180px] rounded-[2rem] overflow-hidden border border-(--color-primary)/30 bg-(--color-primary)/10 flex items-center justify-center">
            <div className="text-center p-4">
              <p className="text-3xl md:text-4xl font-bold text-(--color-primary)">
                4+
              </p>
              <p className="text-[10px] uppercase font-bold text-white mt-1">
                Years Practice
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="custom-container mt-12 md:mt-20 w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 border-t border-white/5 pt-10 px-6">
        {[
          { title: 'Academic Credentials', desc: 'DU Alumna, BIRDEM PGT' },
          {
            title: 'Practice Locations',
            desc: 'Popular Diagnostic, Salauddin Hospital',
          },
          { title: 'Metabolic Focus', desc: 'Clinical Nutrition & Research' },
          { title: 'Available Now', desc: '01854-190604', highlight: true },
        ].map((item, i) => (
          <div key={i} className="flex flex-col">
            <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">
              {item.title}
            </p>
            <p
              className={`text-sm ${item.highlight ? 'text-lg font-bold text-(--color-primary)' : 'text-gray-300'}`}
            >
              {item.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
