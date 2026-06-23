import { Link } from 'react-router';

const Footer = () => {
  return (
    <footer className="relative bg-(--color-base-100) text-(--color-base-content) pt-24 pb-12 px-6 overflow-hidden">
      {/* Background Decor */}
      <div
        className="absolute top-0 right-0 w-125 h-100 opacity-10 pointer-events-none"
        style={{
          backgroundImage:
            "url('https://templatekit.jegtheme.com/nouriv/wp-content/uploads/sites/365/2023/04/bg-footer.png')",
          backgroundSize: 'contain',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top right',
        }}
      ></div>

      <div className="relative max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
        {/* Newsletter & Contact Section */}
        <div className="md:col-span-4 flex flex-col gap-6">
          <h2 className="text-3xl font-bold outfit leading-tight text-white">
            Nutri<span className="text-(--color-primary)">Saima</span>
          </h2>
          <p className="text-(--color-text-muted) inter text-sm leading-relaxed">
            Clinical Nutrition & Dietetics Consultant. Dedicated to empowering
            lives through science-based nutrition.
          </p>
          <div className="flex flex-col gap-2 text-sm text-(--color-text-muted)">
            <p>
              Hotline:{' '}
              <span className="text-white font-medium">0666-787822</span>
            </p>
            <p>
              Email:{' '}
              <span className="text-white font-medium">
                saimajahan568@gmail.com
              </span>
            </p>
          </div>
          <div className="flex gap-3">
            {['Facebook', 'Instagram', 'YouTube'].map(platform => (
              <a
                key={platform}
                href="#"
                className="text-xs bg-white/5 px-4 py-2 rounded-lg hover:bg-(--color-primary) transition-all"
              >
                {platform}
              </a>
            ))}
          </div>
        </div>

        {/* Navigation Section */}
        <div className="md:col-span-2">
          <h4 className="font-bold mb-6 outfit tracking-wider uppercase text-xs text-(--color-primary)">
            Explore
          </h4>
          <ul className="space-y-4 text-sm inter text-(--color-text-muted)">
            {['Home', 'About Me', 'Clinical Services', 'Blogs', 'Contact'].map(
              link => (
                <li key={link}>
                  <Link
                    to={
                      link === 'Home'
                        ? '/'
                        : `/${link.toLowerCase().replace(' ', '')}`
                    }
                    className="inline-block hover:translate-x-1 transition-transform hover:text-white"
                  >
                    {link}
                  </Link>
                </li>
              ),
            )}
          </ul>
        </div>

        {/* Credentials Section */}
        <div className="md:col-span-2">
          <h4 className="font-bold mb-6 outfit tracking-wider uppercase text-xs text-(--color-primary)">
            Credentials
          </h4>
          <ul className="space-y-3 text-sm inter text-(--color-text-muted)">
            <li>M.Sc & B.Sc (Hons), Nutrition</li>
            <li>PGT in CND (BIRDEM)</li>
            <li>CCND (BADN)</li>
          </ul>
        </div>

        {/* Asymmetrical Image Grid */}
        <div className="md:col-span-4 grid grid-cols-4 gap-3 auto-rows-[100px]">
          {/* প্রথম বড় ইমেজ (২x২) */}

          <div className="col-span-2 row-span-2 rounded-2xl overflow-hidden cursor-pointer shadow-lg group relative">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Food"
            />

            <div className="absolute inset-0 bg-(--color-primary)/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
          </div>

          {/* ছোট ইমেজ ১ */}

          <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden cursor-pointer shadow-lg group relative">
            <img
              src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=200&q=80"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Food"
            />
          </div>

          {/* ছোট ইমেজ ২ */}

          <div className="col-span-1 row-span-1 rounded-2xl overflow-hidden cursor-pointer shadow-lg group relative">
            <img
              src="https://images.unsplash.com/photo-1473093226795-af9932fe5856?auto=format&fit=crop&w=200&q=80"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Food"
            />
          </div>

          {/* মাঝারি ইমেজ (২x১) */}

          <div className="col-span-2 row-span-1 rounded-2xl overflow-hidden cursor-pointer shadow-lg group relative">
            <img
              src="https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=200&q=80"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              alt="Food"
            />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="relative max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-xs text-gray-400 inter">
          &copy; {new Date().getFullYear()} NutriSaima Jahan. All rights
          reserved.
        </div>
        <div className="text-xs text-gray-400 inter flex gap-8">
          <Link to="/terms" className="hover:text-white">
            Terms & Conditions
          </Link>
          <Link to="/privacy" className="hover:text-white">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
