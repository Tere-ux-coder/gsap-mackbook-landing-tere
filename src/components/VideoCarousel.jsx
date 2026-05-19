import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const VideoCarousel = () => {
  // Your perfect 5-video array
  const highlightsSlides = [
    {
      id: 1,
      textLists: ["Enter M3, M3 Pro, and M3 Max.", "The fastest chips ever built for a personal computer."],
      video: "/videos/feature-1.mp4",
    },
    {
      id: 2,
      textLists: ["Titanium-class graphics processing.", "A massive leap forward in rendering power."],
      video: "/videos/feature-2.mp4",
    },
    {
      id: 3,
      textLists: ["Up to 22 hours of battery life.", "Go all day without looking for a plug."],
      video: "/videos/feature-3.mp4",
    },
    {
      id: 4,
      textLists: ["Liquid Retina XDR display.", "The best display ever on a laptop."],
      video: "/videos/feature-4.mp4",
    },
    {
      id: 5,
      textLists: ["A complete pro connectivity array.", "Connect everything you need, anywhere."],
      video: "/videos/feature-5.mp4",
    }
  ];

  const [activeId, setActiveId] = useState(1);
  const videoRefs = useRef([]);

  // Handle playing and sliding animations smoothly
useEffect(() => {
    videoRefs.current.forEach((video, index) => {
      if (video) {
        if (index + 1 === activeId) {
          video.play().catch((err) => console.log("Video play interrupted:", err));
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });

 const track = document.getElementById('slider-track');
    if (track) {
      gsap.to('#slider-track', {
        transform: `translateX(-${(activeId - 1) * 100}%)`,
        duration: 1,
        ease: 'power2.inOut'
      });
    }
  }, [activeId]);

  return (
    <div className="w-full bg-zinc-900 py-16 overflow-hidden px-4 md:px-16">
      <div className="max-w-6xl mx-auto relative">
        
        {/* Main Sliding Window Wrapper Container */}
        <div className="block relative w-full h-[300px] md:h-[550px] bg-black rounded-3xl border border-zinc-800 overflow-hidden">
          
          {/* This is the track that moves left and right */}
          <div 
            className="flex h-full w-full transition-transform duration-700 ease-in-out"
            style={{ transform: `translateX(-${(activeId - 1) * 100}%)` }}
          >
            {highlightsSlides.map((slide, index) => (
              <div key={slide.id} className="min-w-full w-full h-full relative flex items-center justify-center bg-black flex-shrink-0">
                
                {/* Only render or play the video if it's nearby to save your MacBook Air RAM */}
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  src={slide.video}
                  muted
                  playsInline
                  loop
                  preload="auto"
                  className="w-full h-full object-cover block"
                />

                {/* Text Overlay Layer */}
                <div className="absolute top-12 left-12 z-20 max-w-md pointer-events-none">
                  {slide.textLists.map((text) => (
                    <p key={text} className="text-xl md:text-3xl font-medium text-white tracking-tight leading-snug mb-1 drop-shadow-lg">
                      {text}
                    </p>
                  ))}
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* Dynamic Navigation Dots */}
        <div className="flex justify-center items-center mt-8 gap-4">
          <div className="bg-zinc-800/60 backdrop-blur-md px-6 py-3 rounded-full border border-zinc-700/50 flex items-center gap-3">
            {highlightsSlides.map((slide) => (
              <button
                key={slide.id}
                onClick={() => setActiveId(slide.id)}
                className={`h-2.5 rounded-full transition-all duration-500 ${activeId === slide.id ? 'w-8 bg-white' : 'w-2.5 bg-zinc-500 hover:bg-zinc-400'}`}
                title={`Slide ${slide.id}`}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default VideoCarousel;