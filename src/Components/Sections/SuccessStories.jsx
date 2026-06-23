import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, Star } from 'lucide-react'; // Star আইকন যোগ করা হয়েছে

const ClientReviews = () => {
  const reviews = [
    {
      name: 'Grace L.',
      goal: 'Metabolic Reset',
      feedback:
        'I was amazed that such a transformation was possible without restrictive dieting. The plan was so sustainable that I never felt limited.',
      avatar: 'https://i.pravatar.cc/100?u=1',
    },
    {
      name: 'Nina S.',
      goal: 'Weight Optimization',
      feedback:
        'The scientific approach here is truly unique. Beyond weight loss, I noticed significant improvements in my overall health markers.',
      avatar: 'https://i.pravatar.cc/100?u=2',
    },
    {
      name: 'John D.',
      goal: 'Sustainable Health',
      feedback:
        'I never thought losing 15kg without feeling hungry was possible. Every piece of advice was perfectly tailored to my body.',
      avatar: 'https://i.pravatar.cc/100?u=3',
    },
  ];

  const [index, setIndex] = useState(0);

  return (
    <section className="py-20 w-full bg-base-100">
      <div className="custom-container">
        <div className="bg-white/[0.03] border border-white/5 p-10 md:p-16 rounded-[2rem] flex flex-col lg:flex-row gap-12 items-center">
          {/* Left: Image with Quote Icon */}
          <div className="relative w-full lg:w-1/3 h-[320px] rounded-[1.5rem] overflow-hidden shadow-2xl">
            <img
              src="https://templatekit.jegtheme.com/nouriv/wp-content/uploads/sites/365/2023/04/a-woman-cut-a-ripe-avocado-and-holds-two-halves-in-her-hands-vegetarianism--1536x1024.jpg"
              className="w-full h-full object-cover"
              alt="Client Success"
            />
            <div className="absolute top-6 left-6 bg-primary p-3 rounded-full">
              <Quote className="w-6 h-6 text-white" />
            </div>
          </div>

          {/* Right: Review Slider */}
          <div
            className="w-full lg:w-2/3 cursor-pointer"
            onClick={() => setIndex(prev => (prev + 1) % reviews.length)}
          >
            <div className="h-[250px] relative">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.5 }}
                  className="absolute w-full"
                >
                  {/* Star Ratings */}
                  {/* Star Ratings */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        // এখানে fill এবং text কালার পরিবর্তন করা হয়েছে
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold mb-4 block">
                    {reviews[index].goal}
                  </span>
                  <p className="text-xl md:text-2xl text-white/90 font-light leading-relaxed mb-8 italic">
                    "{reviews[index].feedback}"
                  </p>
                  <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                    <img
                      src={reviews[index].avatar}
                      className="w-12 h-12 rounded-full border border-primary/20"
                      alt={reviews[index].name}
                    />
                    <div>
                      <h4 className="font-bold text-sm tracking-wide">
                        {reviews[index].name}
                      </h4>
                      <p className="text-[10px] uppercase text-white/40 tracking-widest">
                        Verified Client
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex gap-2 mt-4">
              {reviews.map((_, i) => (
                <div
                  key={i}
                  className={`h-[2px] transition-all duration-500 ${i === index ? 'w-12 bg-primary' : 'w-6 bg-white/10'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ClientReviews;
