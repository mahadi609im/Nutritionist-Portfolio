import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink } from 'react-router';
import { HiBars3BottomRight, HiXMark } from 'react-icons/hi2';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Chambers', href: '/chambers' },
    { name: 'Blogs', href: '/blogs' },
  ];

  return (
    <>
      <nav className="fixed top-0 z-50 w-full px-[3%] py-4 flex justify-center">
        <div
          className={`w-full max-w-7xl flex items-center justify-between px-6 py-3 rounded-2xl border transition-all duration-500 ${
            scrolled
              ? 'bg-(--color-base-100)/90 backdrop-blur-md border-(--color-border-light)/30 shadow-lg'
              : 'border-transparent'
          }`}
        >
          <Link
            to="/"
            className="text-2xl font-bold outfit text-(--color-base-content)"
          >
            Nutri<span className="text-(--color-primary)">Saima</span>
          </Link>

          {/* DESKTOP LINKS */}
          <div className="hidden lg:flex items-center gap-2">
            {navLinks.map(link => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-xl text-sm font-bold outfit transition-all duration-300 ${
                    isActive
                      ? 'text-(--color-primary) bg-(--color-base-200)'
                      : 'text-(--color-base-content) hover:bg-(--color-base-200)'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/appointment"
              className="hidden md:block bg-(--color-accent) text-(--color-base-100) px-6 py-2.5 rounded-xl text-sm font-bold outfit hover:scale-105 transition-transform shadow-lg"
            >
              Book Appointment
            </Link>

            {/* HAMBURGER BUTTON */}
            <button
              className="lg:hidden text-3xl text-(--color-base-content)"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <HiXMark /> : <HiBars3BottomRight />}
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-24 left-4 right-4 z-40 bg-(--color-base-100) rounded-2xl border border-(--color-border-light) p-6 shadow-2xl lg:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map(link => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-bold outfit text-(--color-base-content) hover:text-(--color-primary) transition-colors"
                >
                  {link.name}
                </NavLink>
              ))}
              <hr className="border-(--color-border-light)" />
              <a
                href="tel:09666787822"
                className="text-center bg-(--color-accent) text-(--color-base-100) py-3 rounded-xl font-bold outfit"
              >
                Book Appointment
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
