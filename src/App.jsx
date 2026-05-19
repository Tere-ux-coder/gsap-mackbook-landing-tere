import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap'; 
import Navbar from './components/Navbar';
import Test3D from './components/Test3D'; 
import Highlights from './components/Highlights';
import VideoCarousel from './components/VideoCarousel';
import PromoGrid from './components/PromoGrid';
import EntertainmentSlider from './components/EntertainmentSlider';
import IphonePromo from './components/IphonePromo';
import Features from './components/Features';
import AirPodsDeepDive from './components/AirPodsDeepDive';
import Footer from './components/Footer'; 

const App = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const videoRef = useRef(null);

  const desktopVideoSrc = "/videos/hero.mp4";
  const mobileVideoSrc = "/videos/smallHero.mp4";

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.muted = true;
      video.playsInline = true;
      video.setAttribute('playsinline', 'true');
      video.setAttribute('muted', 'true');
      
      video.play().catch((err) => {
        console.log("Mobile restrictions handled safely:", err);
      });
    }
    // 1. When the user scrolls to the AirPods section, smoothly morph the page white
gsap.to('body', {
  scrollTrigger: {
    trigger: '#airpods',
    start: 'top 60%', // Turns white when the section enters the view
    end: 'bottom 20%',
    toggleActions: 'play reverse play reverse',
  },
  backgroundColor: '#f5f5f7', // Apple's official premium light gray background
  duration: 0.8,
  ease: 'power2.out',
});

// 2. When the user leaves the AirPods/Promo sections, turn it back to rich black
gsap.to('body', {
  scrollTrigger: {
    trigger: '#airpods',
    start: 'bottom 40%',
    toggleActions: 'play none none reverse',
  },
  backgroundColor: '#000000',
  duration: 0.8,
});

    // High-End Animations
    gsap.to('#hero-title', { opacity: 1, y: 0, duration: 1.2, delay: 0.3, ease: 'power2.out' });
    gsap.to('#cta', { opacity: 1, y: 0, duration: 1, delay: 0.8, ease: 'power1.inOut' });
    
    if (window.innerWidth < 768) {
      gsap.set('#video-wrapper', { opacity: 1, scale: 1 });
    } else {
      gsap.to('#video-wrapper', { opacity: 1, scale: 1, duration: 1.5, delay: 0.5, ease: 'power2.inOut' });
    }
  }, [isMobile]);

  return (
    <main className="bg-black min-h-screen text-white relative w-full overflow-x-hidden pb-20">
      {/* 1. Global Apple Navigation Bar */}
      <Navbar />
      
      {/* 2. Advanced Apple Product Quick-Link Ribbon */}
      <div className="w-full bg-zinc-900/40 border-b border-zinc-800/50 backdrop-blur-md py-4 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="max-w-4xl mx-auto flex justify-between items-center gap-8 px-6">
          
          {/* iPhone Pro Link */}
          <a href="#iphone" className="flex flex-col items-center group cursor-pointer min-w-[60px]">
            <img src="https://www.apple.com/v/iphone-15-pro/c/images/overview/welcome/hero_endframe__cvvj8mda466u_large.jpg" alt="iPhone Pro" className="w-10 h-10 object-contain opacity-70 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105" />
            <span className="text-[11px] font-light text-zinc-400 group-hover:text-zinc-100 mt-1">iPhone Pro</span>
          </a>

          {/* Apple Watch Link */}
          <a href="#watch" className="flex flex-col items-center group cursor-pointer min-w-[60px]">
            <img src="https://www.apple.com/v/watch/bm/images/overview/select/product_se__b9v8v7wbe99e_large.png" alt="Apple Watch" className="w-10 h-10 object-contain opacity-70 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105" />
            <span className="text-[11px] font-light text-zinc-400 group-hover:text-zinc-100 mt-1">Watch</span>
          </a>

          {/* AirPods Link */}
          <a href="#airpods" className="flex flex-col items-center group cursor-pointer min-w-[60px]">
            <img src="https://www.apple.com/v/airpods/shared/overview/images/overview/airpods_3_generation__b9z43g96v9ye_large.png" alt="AirPods" className="w-10 h-10 object-contain opacity-70 group-hover:opacity-100 transition-all duration-300 transform group-hover:scale-105" />
            <span className="text-[11px] font-light text-zinc-400 group-hover:text-zinc-100 mt-1">AirPods</span>
          </a>

          {/* MacBook Pro Link (Active) */}
          <a href="#mac" className="flex flex-col items-center group cursor-pointer min-w-[60px]">
            <img src="https://www.apple.com/v/macbook-pro/aj/images/overview/hero_endframe__cb697v6g176y_large.jpg" alt="MacBook Pro" className="w-10 h-10 object-contain opacity-100 scale-105" />
            <span className="text-[11px] font-medium text-blue mt-1">MacBook Pro</span>
          </a>

        </div>
      </div>

      {/* Main Container Wrapper (Handles Centered Grid Content Only) */}
      <div className="w-full flex flex-col justify-center items-center pt-20 px-4 text-center">
        
        {/* Title Header */}
        <h1 
          id="hero-title" 
          className="text-4xl md:text-6xl font-bold opacity-0 transform translate-y-10 mb-2" 
          style={{ color: '#f5f5f7' }}
        >
          MacBook Pro
        </h1>
        
        <p className="text-xl md:text-2xl text-zinc-400 font-medium mb-6">
          Mind-blowing. Head-turning.
        </p>

        {/* Video Frame Container */}
        <div 
          id="video-wrapper" 
          className="w-11/12 md:w-8/12 my-4 flex justify-center items-center border border-zinc-800 rounded-2xl overflow-hidden aspect-video bg-zinc-950 shadow-2xl relative md:opacity-0 md:transform md:scale-95"
        >
          <video 
            ref={videoRef} 
            key={isMobile ? "hero-mobile" : "hero-desktop"}
            autoPlay 
            muted 
            playsInline
            loop 
            preload="auto" 
            className="w-full h-full object-cover"
          >
            <source src={isMobile ? mobileVideoSrc : desktopVideoSrc} type="video/mp4" />
          </video>
        </div>

        {/* 3D Model Section */}
        <div className="w-full max-w-4xl">
          <Test3D />
        </div>

        {/* Dynamic Standard Core Sections */}
        <Highlights />
        <VideoCarousel />
        <Features />

        {/* Call to Action Block */}
        <div id="cta" className="flex flex-col items-center opacity-0 transform translate-y-10 mt-12">
          <a href="#buy" className="px-6 py-2 rounded-full bg-blue text-white font-medium hover:bg-blue/90 transition-all text-sm mb-2">
            Buy
          </a>
          <p className="text-zinc-500 text-xs">From $1599 or $133.25/mo. for 24 mo.</p>
        </div>

      </div> {/* 👈 Centering container closed cleanly here! */}

      {/* Premium Product Extensions Showcase (Allowed to expand to full screen bounds) */}
      <AirPodsDeepDive />  
      <IphonePromo />

      {/* 🚀 NEW: my Beautiful Modern Apple Layout Sections! */}
      <PromoGrid />
      <EntertainmentSlider />

      <Footer />
    </main>
  );
};

export default App;