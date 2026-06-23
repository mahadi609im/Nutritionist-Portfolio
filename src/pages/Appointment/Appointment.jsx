import { useRef } from 'react';
import emailjs from '@emailjs/browser';
import {
  FaMapMarkerAlt,
  FaUser,
  FaPhoneAlt,
  FaCalendarAlt,
  FaNotesMedical,
  FaClock,
  FaEnvelope,
} from 'react-icons/fa';

const Appointment = () => {
  const form = useRef();

  const sendEmail = e => {
    e.preventDefault();

    emailjs
      .sendForm(
        'service_gjw5fqt',
        'template_vzmws0e',
        form.current,
        'jGx083QNylKrgVx-F',
      )
      .then(
        () => {
          alert(
            'Your appointment request has been sent successfully. We will contact you shortly.',
          );
          form.current.reset();
        },
        error => {
          alert('Failed to send request. Please try again.');
          console.error(error);
        },
      );
  };

  return (
    <div className="min-h-screen bg-(--color-base-200) py-32 font-sans">
      <div className="custom-container max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Info Section */}
        {/* Left: Info Section */}
        <div className="space-y-10">
          <div>
            <h2 className="text-(--color-primary) text-[10px] font-bold uppercase tracking-[0.3em] mb-3">
              Book Appointment
            </h2>
            <h1 className="text-4xl md:text-5xl font-bold text-(--color-base-content) leading-tight">
              Let's <span className="text-(--color-primary)">Connect</span>
            </h1>
            <p className="text-(--color-text-muted) text-sm mt-4 leading-relaxed max-w-sm">
              Professional nutrition guidance tailored to your unique health
              goals. Let's work together to build a healthier version of you.
            </p>
          </div>

          {/* Added Information Panel */}
          <div className="bg-(--color-base-300) p-6 rounded-2xl border border-(--color-border-light)">
            <h4 className="text-sm font-bold text-(--color-base-content) mb-4">
              Preparation Checklist:
            </h4>
            <ul className="text-[12px] text-(--color-text-muted) space-y-2 list-disc list-inside">
              <li>Have your recent medical reports ready.</li>
              <li>Mention any existing health conditions or allergies.</li>
              <li>List of your current medications (if any).</li>
              <li>A brief note on your current eating habits.</li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                name: 'Jatrabari Chamber',
                time: 'Sat, Mon, Wed | 07:30 PM',
                fee: '800 BDT',
              },
              {
                name: 'Wari Hospital',
                time: 'Sun, Tue, Thu | 05:00 PM',
                fee: '1000 BDT',
              },
            ].map((loc, idx) => (
              <div
                key={idx}
                className="group p-6 rounded-2xl bg-(--color-base-300) border border-(--color-border-light) hover:border-(--color-primary) transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-(--color-base-200) text-(--color-primary) border border-(--color-border-light) group-hover:scale-110 transition-transform">
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <h4 className="text-(--color-base-content) text-sm font-bold">
                    {loc.name}
                  </h4>
                </div>

                <div className="space-y-2 mt-4 pt-4 border-t border-(--color-border-light)">
                  <div className="flex items-center gap-2 text-(--color-text-muted) text-[11px]">
                    <FaClock className="text-(--color-primary)" size={12} />
                    <span>{loc.time}</span>
                  </div>
                  <div className="flex items-center gap-2 text-(--color-text-muted) text-[11px]">
                    <FaNotesMedical
                      className="text-(--color-primary)"
                      size={12}
                    />
                    <span>Fee: {loc.fee}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {/* Right: Modern Form */}
        <div className="bg-(--color-base-300) p-8 rounded-2xl shadow-2xl h-fit border border-(--color-border-light)">
          <form ref={form} onSubmit={sendEmail} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <FaUser className="absolute left-3 top-3.5 text-(--color-primary) text-xs" />
                <input
                  name="user_name"
                  type="text"
                  placeholder="Name"
                  required
                  className="w-full bg-(--color-base-200) p-3 pl-9 rounded-lg text-(--color-base-content) text-sm outline-none focus:ring-1 focus:ring-(--color-primary)"
                />
              </div>
              <div className="relative">
                <FaPhoneAlt className="absolute left-3 top-3.5 text-(--color-primary) text-xs" />
                <input
                  name="user_phone"
                  type="tel"
                  placeholder="Phone"
                  required
                  className="w-full bg-(--color-base-200) p-3 pl-9 rounded-lg text-(--color-base-content) text-sm outline-none focus:ring-1 focus:ring-(--color-primary)"
                />
              </div>
            </div>

            {/* Email Field Added Here */}
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-3.5 text-(--color-primary) text-xs" />
              <input
                name="user_email"
                type="email"
                placeholder="Email Address"
                required
                className="w-full bg-(--color-base-200) p-3 pl-9 rounded-lg text-(--color-base-content) text-sm outline-none focus:ring-1 focus:ring-(--color-primary)"
              />
            </div>

            <div className="relative">
              <FaMapMarkerAlt className="absolute left-3 top-3.5 text-(--color-primary) text-xs" />
              <select
                name="chamber"
                className="w-full bg-(--color-base-200) p-3 pl-9 rounded-lg text-(--color-base-content) text-sm outline-none"
              >
                <option value="Jatrabari">Jatrabari</option>
                <option value="Wari">Wari</option>
              </select>
            </div>

            <div className="relative">
              <FaCalendarAlt className="absolute left-3 top-3.5 text-(--color-primary) text-xs" />
              <input
                name="date"
                type="date"
                required
                className="w-full bg-(--color-base-200) p-3 pl-9 rounded-lg text-(--color-base-content) text-sm outline-none scheme-dark"
              />
            </div>

            <div className="relative">
              <FaNotesMedical className="absolute left-3 top-3.5 text-(--color-primary) text-xs" />
              <textarea
                name="message"
                placeholder="Your health goals..."
                rows="3"
                className="w-full bg-(--color-base-200) p-3 pl-9 rounded-lg text-(--color-base-content) text-sm outline-none focus:ring-1 focus:ring-(--color-primary)"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-(--color-primary) text-(--color-base-200) py-3 rounded-lg font-bold text-sm hover:opacity-90 transition-all uppercase tracking-wider"
            >
              Confirm Appointment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Appointment;
