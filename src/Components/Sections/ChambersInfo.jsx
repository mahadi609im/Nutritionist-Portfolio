const ChambersInfo = () => {
  const chambers = [
    {
      name: 'Popular Diagnostic Center',
      location: 'Jatrabari, Dhaka',
      days: 'Sat, Mon, Wed',
      time: '07:30 AM - 09:00 PM',
      mapLink: '#',
    },
    {
      name: 'Salauddin Specialized Hospital',
      location: 'Wari, Dhaka',
      days: 'Sun, Tue, Thu',
      time: '05:00 PM - 08:30 PM',
      mapLink: '#',
    },
  ];

  return (
    <section className="py-24 w-full">
      <div className="custom-container">
        {/* Minimalist Heading */}
        <div className="mb-8 md:mb-24 flex items-center gap-4 md:gap-8">
          <div className="h-px w-8 md:w-20 bg-white/20"></div>
          <h2 className="text-sm font-bold uppercase tracking-[0.4em] text-white/50">
            Chambers
          </h2>
        </div>

        {/* List Layout */}
        <div className="flex flex-col gap-12">
          {chambers.map((chamber, index) => (
            <div
              key={index}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start group"
            >
              {/* Name & Location */}
              <div className="col-span-1">
                <h3 className="text-2xl font-bold mb-1">{chamber.name}</h3>
                <p className="text-color-text-muted text-sm tracking-wide">
                  {chamber.location}
                </p>
              </div>

              {/* Time & Days */}
              <div className="col-span-1 flex flex-col gap-1 text-sm text-white/70">
                <p>{chamber.days}</p>
                <p className="text-white/40">{chamber.time}</p>
              </div>

              {/* Action Link */}
              <div className="col-span-1 md:text-right">
                <a
                  href={chamber.mapLink}
                  className="inline-block py-2 px-4 border border-white/10 text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
                >
                  Get Directions
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ChambersInfo;
