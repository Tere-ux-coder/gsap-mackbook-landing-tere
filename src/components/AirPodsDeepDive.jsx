import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register the ScrollTrigger plugin with GSAP core
gsap.registerPlugin(ScrollTrigger);

const AirPodsDeepDive = () => {
  useEffect(() => {
    // Force GSAP to recalculate the whole DOM layout height accurately
    ScrollTrigger.refresh();

    // Elegant reveal animation when the user scrolls down to this section
    const anim1 = gsap.fromTo('#airpods-text-header', 
      { opacity: 0, y: 40 },
      {
        scrollTrigger: {
          trigger: '#airpods', // Linked to our clean, updated anchor link ID
          start: "top 80%", 
          toggleActions: "play none none none"
        },
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out'
      }
    );

    const anim2 = gsap.fromTo('#airpods-product-img', 
      { opacity: 0, y: 60 },
      {
        scrollTrigger: {
          trigger: '#airpods',
          start: "top 75%",
          toggleActions: "play none none none"
        },
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: 'power2.out'
      }
    );

    return () => {
      anim1.scrollTrigger?.kill();
      anim2.scrollTrigger?.kill();
    };
  }, []);

  return (
    <section 
      id="airpods"
      className="w-full my-12 max-w-6xl mx-auto rounded-3xl h-125 md:h-162.5 relative overflow-hidden flex flex-col items-center justify-between shadow-2xl bg-zinc-100"
    >
      {/* Backup Base Background Image - Absolute path */}
      <img 
        src="/Images/test-3d-bg.jpg" 
        alt="Background" 
        className="absolute inset-0 w-full h-full object-cover pointer-events-none z-0"
      />
      
      {/* Upper Header Section with Cinematic Typography */}
      <div id="airpods-text-header" className="z-10 text-center pt-12 md:pt-24 max-w-2xl px-6 relative">
        <span className="text-zinc-500 font-medium tracking-wider text-xs uppercase mb-2 block">
          Personalized Spatial Audio
        </span>
        <h2 className="text-4xl md:text-6xl font-bold text-zinc-950 tracking-tighter leading-none mb-4">
          The magic has been <br />
          reimagined.
        </h2>
        <p className="text-zinc-600 text-xs md:text-sm leading-relaxed font-light mx-auto max-w-md">
          Adaptive Audio intelligently tailors noise control to your environment. Transparency mode lets the world in while you listen.
        </p>
      </div>

      {/* Central AirPods Container - Fully Responsive Layout */}
      <div className="w-full h-1/2 flex justify-center items-end p-4 md:p-8 z-10 relative">
        <img 
          id="airpods-product-img" 
          src="/Images/air-pods.jpg" 
          alt="Apple AirPods Pro" 
          className="max-w-[80%] max-h-full object-contain transform hover:scale-105 transition-transform duration-700 ease-in-out cursor-pointer drop-shadow-xl"
        />
      </div>

      {/* Subtle Bottom Ambient Gradient Overlay */}
      <div className="absolute bottom-0 inset-x-0 h-1/4 bg-gradient-to-t from-zinc-100 to-transparent pointer-events-none z-1" />
    </section>
  );
};

export default AirPodsDeepDive;