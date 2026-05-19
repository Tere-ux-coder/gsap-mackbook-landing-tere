import React, { useEffect } from 'react';
import gsap from 'gsap';

const IphonePromo = () => {
  useEffect(() => {
    // Elegant reveal animation when the user scrolls down to this section
    gsap.from('#promo-text', {
      scrollTrigger: '#promo-container',
      opacity: 0,
      y: 40,
      duration: 1.2,
      ease: 'power3.out'
    });
  }, []);

  return (
    <section 
      id="iphone"
      className="w-full my-12 max-w-6xl mx-auto rounded-3xl h-[450px] md:h-[600px] relative overflow-hidden border border-zinc-800 bg-cover bg-center flex flex-col justify-between p-8 md:p-16 shadow-2xl"
      style={{ backgroundImage: `url("/Images/iphone11-pro-bg.jpg")` }} // 💡 Absolute root path to your image asset!
    >
      {/* Upper Text Description */}
      <div id="promo-text" className="max-w-md text-left z-10">
        <span className="text-orange-500 font-semibold tracking-wider text-xs uppercase mb-2 block">
          Pro Camera System
        </span>
        <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight leading-none mb-4">
          iPhone Pro. <br />
          And then there was Pro.
        </h2>
        <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
          A transformative triple‑camera system that adds tons of capability without complexity. An unprecedented leap in battery life.
        </p>
      </div>

      {/* Lower Interactive Action Trigger Links */}
      <div className="flex items-center gap-6 z-10">
        <a 
          href="#learn-more" 
          className="text-blue hover:underline text-sm md:text-md flex items-center gap-1 group font-medium"
        >
          Learn more 
          <span className="transform group-hover:translate-x-1 transition-transform inline-block">→</span>
        </a>
        <a 
          href="#buy-iphone" 
          className="bg-blue text-white px-5 py-2 rounded-full text-xs font-medium hover:bg-blue/90 transition-all shadow-md"
        >
          Buy
        </a>
      </div>

      {/* Premium Dark Gradient Overlay to guarantee text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent pointer-events-none" />
    </section>
  );
};

export default IphonePromo;