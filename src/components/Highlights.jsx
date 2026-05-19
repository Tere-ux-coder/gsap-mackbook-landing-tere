import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin so GSAP knows when the user scrolls
gsap.registerPlugin(ScrollTrigger);

const Highlights = () => {
  useEffect(() => {
    // Cinematic fade-in for the main headings
    gsap.to('.highlight-title', {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.2, // Delays the second title slightly for a wave effect
      scrollTrigger: {
        trigger: '#highlights-section',
        start: 'top 80%', // Starts animation when the top of the section hits 80% of the screen
        toggleActions: 'play none none none',
      }
    });

    // Premium slide-up for the info cards
    gsap.to('.highlight-card', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.3, // Animates cards one by one beautifully
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#cards-container',
        start: 'top 85%',
        toggleActions: 'play none none none',
      }
    });
  }, []);

  return (
    <section id="highlights-section" className="w-full bg-zinc-900 py-24 px-6 md:px-16 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Block */}
        <div className="md:flex justify-between items-end mb-12 w-full border-b border-zinc-800 pb-6">
          <h2 className="highlight-title opacity-0 transform translate-y-10 text-3xl md:text-5xl font-semibold text-zinc-100">
            Get the highlights.
          </h2>
          <div className="highlight-title opacity-0 transform translate-y-10 flex flex-wrap gap-5 mt-4 md:mt-0">
            <p className="text-blue hover:underline cursor-pointer flex items-center gap-1 text-sm md:text-base font-medium">
              Watch the film 
              <span className="text-xs">▶</span>
            </p>
            <p className="text-blue hover:underline cursor-pointer flex items-center gap-1 text-sm md:text-base font-medium">
              Watch the event 
              <span className="text-xs">❯</span>
            </p>
          </div>
        </div>

        {/* Upgraded Bento-Style Info Cards Container */}
        <div id="cards-container" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 */}
          <div className="highlight-card opacity-0 transform translate-y-16 md:col-span-2 bg-zinc-950 border border-zinc-800/60 p-8 rounded-3xl min-h-[300px] flex flex-col justify-between hover:border-zinc-700 transition-all duration-300 backdrop-blur-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Performance</span>
            <p className="text-xl md:text-2xl font-medium text-zinc-300 mt-4 leading-relaxed">
              <span className="text-white font-semibold">M3, M3 Pro, and M3 Max chips.</span> Huge leaps in graphics capability mean game environments look incredibly detailed and realistic.
            </p>
          </div>

          {/* Card 2 */}
          <div className="highlight-card opacity-0 transform translate-y-16 bg-zinc-950 border border-zinc-800/60 p-8 rounded-3xl min-h-[300px] flex flex-col justify-between hover:border-zinc-700 transition-all duration-300 backdrop-blur-md">
            <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Battery Life</span>
            <p className="text-lg md:text-xl font-medium text-zinc-300 mt-4 leading-relaxed">
              Up to <span className="text-white font-semibold">22 hours</span> of battery life. Go all day without plugging in.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Highlights;