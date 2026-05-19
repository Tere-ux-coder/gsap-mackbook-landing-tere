import React from 'react';
import { Search, ShoppingBag, Menu } from 'lucide-react';

const Navbar = () => {
  // Apple's official standard navigation links
  const navLinks = ['Store', 'Mac', 'iPad', 'iPhone', 'Watch', 'AirPods', 'TV & Home', 'Entertainment', 'Accessories', 'Support'];

  return (
    <header className="w-full absolute top-0 left-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5 px-6 md:px-16 h-12 flex items-center justify-center">
      <div className="w-full max-w-6xl flex justify-between items-center text-zinc-300 text-xs font-light">
        
        {/* 1. Apple Custom SVG Logo */}
        <a href="/" className="hover:text-white transition-all cursor-pointer">
          <svg height="44" viewBox="0 0 14 44" width="14" xmlns="http://www.w3.org/2000/svg" className="fill-current">
            <path d="m13.0729 17.6825c-.0204 2.2251 1.8277 3.2985 1.8499 3.3113-.0154.0538-.2885.987-.9457 1.9542-.5677.8346-1.1573 1.6635-2.0943 1.6808-.9213.0154-1.2163-.5482-2.27-.5482-1.0519 0-1.3811.5303-2.2504.564-.8547.0321-1.5178-.7654-2.0911-1.5898-1.1738-1.6873-2.0717-4.7587-.8644-6.8529.6015-1.0391 1.6694-1.6994 2.8228-1.7161.8745-.0154 1.6981.5905 2.2325.5905.5324 0 1.5402-.7315 2.5975-.6239.4444.0179 1.6929.1794 2.4952 1.3592-.0641.041-.1.0628-.1.0628zm-2.8833-4.2267c.4699-.5727.7876-1.3682.7005-2.164-.6803.0282-1.5039.4548-1.9907 1.0275-.4215.4894-.7902 1.299-.6915 2.0743.7571.059 1.5116-.3651 1.9817-.9378z"/>
          </svg>
        </a>

        {/* 2. Middle Navigation Links (Hidden on Mobile like real Apple site) */}
        <nav className="hidden md:flex gap-8 items-center">
          {navLinks.map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase().replace(/[^a-z0-9]/g, '')}`} 
              className="hover:text-white transition-all duration-300 cursor-pointer text-[11px]"
            >
              {link}
            </a>
          ))}
        </nav>

        {/* 3. Right Icons (Search, Cart, and Mobile Burger Menu) */}
        <div className="flex gap-6 items-center">
          {/* Search Icon */}
          <button className="hover:text-white transition-all cursor-pointer">
            <Search size={14} strokeWidth={1.5} />
          </button>
          
          {/* Shopping Bag (Cart) Icon */}
          <button className="hover:text-white transition-all cursor-pointer">
            <ShoppingBag size={14} strokeWidth={1.5} />
          </button>

          {/* Mobile Burger Menu (Only visible on small screens) */}
          <button className="md:hidden hover:text-white transition-all cursor-pointer">
            <Menu size={16} strokeWidth={1.5} />
          </button>
        </div>

      </div>
    </header>
  );
};

export default Navbar;