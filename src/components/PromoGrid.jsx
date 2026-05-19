import React from 'react';

const PromoGrid = () => {
  const cards = [
    {
      id: 'wwdc',
      title: 'WWDC 26',
      desc: 'Apple Worldwide Developers Conference. Join us online June 8–12.',
      linkText: 'Learn more',
      linkUrl: '#wwdc',
      bgImage: '/wwdc26-sf-motion-still-last-large-p2_2x.jpg', 
      textStyle: 'text-white'
    },
    {
      id: 'macbook-neo',
      title: 'MacBook Neo',
      desc: 'Amazing Mac. Surprising price.',
      linkText: 'Learn more',
      actionText: 'Buy',
      bgImage: '/hero_macbook_neo__gnm3snkti4a6_mediumtall.jpg', // 💡 Linked to your local MacBook Neo asset!
      textStyle: 'text-zinc-900' // Dark text for light background images
    },
    {
      id: 'watch-11',
      title: 'Apple Watch Series 11',
      desc: 'The ultimate way to watch your health.',
      linkText: 'Learn more',
      actionText: 'Buy',
      bgImage: '/promo_apple_watch_series_11__b63hxviqvonm_medium.jpg', // 💡 Linked to your local Watch 11 asset!
      textStyle: 'text-white'
    },
    {
      id: 'college',
      title: 'Apple for College',
      desc: 'Mac and iPad. Major in any field.',
      linkText: 'Learn more',
      bgImage: '/promo_college_students__bxqdcoxgjzw2_medium.jpg', // 💡 Linked to your local College promo asset!
      textStyle: 'text-zinc-900'
    }
  ];

  return (
    <section className="w-full max-w-6xl mx-auto px-4 my-8 grid grid-cols-1 md:grid-cols-2 gap-4">
      {cards.map((card) => (
        <div 
          key={card.id}
          className={`h-[400px] md:h-[480px] rounded-2xl p-8 flex flex-col justify-between items-center text-center relative overflow-hidden transition-all duration-500 hover:scale-[1.01] shadow-lg bg-cover bg-center ${card.textStyle || ''}`}
          style={{ backgroundImage: `url("${card.bgImage}")` }}
        >
          {/* Dynamic Text Content Overlay */}
          <div className="max-w-sm z-10">
            <h3 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">{card.title}</h3>
            <p className="text-sm md:text-base opacity-90 font-normal leading-snug mb-4">{card.desc}</p>
            
            {/* Interactive Buttons */}
            <div className="flex items-center justify-center gap-4 text-sm font-medium">
              <a href={card.linkUrl || '#'} className="text-blue hover:underline flex items-center gap-1">
                {card.linkText} <span className="text-xs">➔</span>
              </a>
              {card.actionText && (
                <a href="#" className="bg-blue text-white px-4 py-1.5 rounded-full text-xs hover:bg-blue/90 transition-all">
                  {card.actionText}
                </a>
              )}
            </div>
          </div>

          {/* Transparent dark protective overlay for text readability on dark-imaged cards */}
          {card.textStyle === 'text-white' && (
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/20 pointer-events-none z-0" />
          )}
        </div>
      ))}
    </section>
  );
};

export default PromoGrid;