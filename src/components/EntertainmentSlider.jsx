import React from 'react';

const EntertainmentSlider = () => {
  const shows = [
    { 
      title: 'Mother Monster', 
      genre: 'Music', 
      desc: 'Mayhem in an intimate, surreal new setting.', 
      tag: 'Stream now',
      bgImage: '/225x338CA.TVA23C01 (1).webp' // 💡 Your real Apple music poster graphic!
    },
    { 
      title: 'Mystery Island', 
      genre: 'Mystery', 
      desc: "Welcome to the island. Don't ask questions.", 
      tag: 'Stream now',
      bgImage: '/688x368sr (1).jpg' // 💡 Your real Apple widescreen cinematic landscape asset!
    },
    { 
      title: 'F1 on Apple TV', 
      genre: 'Sports', 
      desc: 'Every Grand Prix™, live and on demand.', 
      tag: 'Stream now',
      bgImage: '/hero_endframe__e4ls9pihykya_medium.jpg' // 💡 Using your extra hero endframe asset for sport streaming!
    }
  ];

  return (
    <section className="w-full bg-black py-16 text-white border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-6 mb-8 text-left">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Endless entertainment.</h2>
        <p className="text-zinc-400 text-sm md:text-md mt-1">Stream now on the Apple TV app.</p>
      </div>

      {/* Horizontal Swipe/Scroll Track */}
      <div className="w-full overflow-x-auto whitespace-nowrap px-6 scrollbar-hide flex gap-6 pb-6">
        {shows.map((show, idx) => (
          <div 
            key={idx}
            className="inline-block min-w-[280px] md:min-w-[420px] h-[240px] md:h-[320px] bg-zinc-900 border border-zinc-800/60 rounded-2xl p-6 relative flex flex-col justify-end whitespace-normal transition-all group cursor-pointer hover:border-zinc-600 bg-cover bg-center shadow-2xl"
            style={{ backgroundImage: `url("${show.bgImage}")` }}
          >
            {/* Show Text Information Overlay */}
            <div className="z-10 text-left">
              <span className="text-xs uppercase tracking-wider font-bold text-zinc-300 bg-black/40 px-2 py-0.5 rounded-md inline-block mb-1">{show.genre}</span>
              <h4 className="text-xl md:text-2xl font-bold text-white mb-1 group-hover:text-blue transition-colors drop-shadow-md">{show.title}</h4>
              <p className="text-xs md:text-sm text-zinc-200 font-normal max-w-xs mb-4 drop-shadow-sm">{show.desc}</p>
              
              <button className="bg-white text-zinc-950 px-5 py-2 rounded-full text-xs font-bold shadow-md hover:bg-zinc-200 transition-colors transform active:scale-95">
                {show.tag}
              </button>
            </div>

            {/* Gradient Mask: Darkens the bottom area to ensure readable typography */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent rounded-2xl pointer-events-none" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default EntertainmentSlider;