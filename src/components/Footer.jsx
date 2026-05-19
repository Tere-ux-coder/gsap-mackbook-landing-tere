import React from 'react';

const Footer = () => {
  return (
    <footer className="w-full py-8 px-5 sm:px-10 bg-zinc-950 border-t border-zinc-800 text-zinc-400 text-xs">
      <div className="max-w-6xl mx-auto w-full">
        
        {/* Top Retailer Note */}
        <div className="pb-5 border-b border-zinc-800">
          <p>
            More ways to shop: <span className="underline text-blue cursor-pointer">Find an Apple Store</span> or <span className="underline text-blue cursor-pointer">other retailer</span> near you. Or call 1-800-MY-APPLE.
          </p>
        </div>

        {/* Bottom Copyright & Links */}
        <div className="flex flex-col md:flex-row md:items-center justify-between pt-5 gap-4">
          <div>
            <p className="font-semibold text-zinc-500">
              Copyright © 2026 Apple Inc. All rights reserved. Developed by Terefe.
            </p>
          </div>
          
          {/* Legal Directory Grid */}
          <div className="flex flex-wrap gap-2 sm:gap-4 text-zinc-500">
            {['Privacy Policy', 'Terms of Use', 'Sales Policy', 'Legal', 'Site Map'].map((link, i) => (
              <span key={i} className="hover:text-zinc-200 cursor-pointer transition-all">
                {link} {i !== 4 && <span className="ml-2 text-zinc-700">|</span>}
              </span>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;