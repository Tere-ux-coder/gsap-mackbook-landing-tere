import React from 'react';
import { Code2, Database, Layout, Smartphone, Globe, ArrowUpRight } from 'lucide-react';

const Features = () => {
  const cards = [
    {
      id: 1,
      size: "md:col-span-2 row-span-2",
      icon: <Code2 className="w-8 h-8 text-blue" />,
      title: "Full-Stack Software Architecture",
      desc: "Building production-ready web applications using React, Node.js, Express, and modern JavaScript pipelines.",
      badge: "Core Stack"
    },
    {
      id: 2,
      size: "md:col-span-1 row-span-1",
      icon: <Database className="w-6 h-6 text-emerald-400" />,
      title: "Relational Databases",
      desc: "Designing secure, high-performance MySQL schemas and managing database application integrity.",
      badge: "SQL"
    },
    {
      id: 3,
      size: "md:col-span-1 row-span-1",
      icon: <Globe className="w-6 h-6 text-purple-400" />,
      title: "3D Web Graphics",
      desc: "Integrating immersive, interactive 3D models directly into front-end canvases using Three.js.",
      badge: "Next Gen"
    },
    {
      id: 4,
      size: "md:col-span-1 row-span-1",
      icon: <Layout className="w-6 h-6 text-amber-400" />,
      title: "Tailwind v4 Design",
      desc: "Engineering pixel-perfect, lightning-fast responsive layouts with utility-first CSS frameworks.",
      badge: "UI/UX"
    },
    {
      id: 5,
      size: "md:col-span-2 row-span-1",
      icon: <Smartphone className="w-7 h-7 text-rose-400" />,
      title: "Enterprise Solutions: Ararsa Dental Management System",
      desc: "Architecting a comprehensive system featuring dynamic patient files, cyclical financial reporting engines, and integrated real-time multi-portal secure messaging portals.",
      badge: "Featured Project"
    }
  ];

  return (
    <section className="w-full bg-black py-24 px-4 md:px-16 text-white">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Typography Block */}
        <div className="mb-16">
          <p className="text-zinc-500 text-lg font-semibold tracking-wider uppercase mb-2">Capabilities</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            Engineered to perform.<br />Designed to scale.
          </h2>
        </div>

        {/* The Bento Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[220px]">
          {cards.map((card) => (
            <div
              key={card.id}
              className={`group relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-zinc-900/30 backdrop-blur-md p-8 flex flex-col justify-between transition-all duration-500 hover:border-zinc-700 hover:bg-zinc-900/50 ${card.size}`}
            >
              {/* Top Row: Icon and Badge */}
              <div className="flex justify-between items-start">
                <div className="p-3 bg-zinc-800/50 rounded-2xl border border-zinc-700/30 group-hover:scale-110 transition-transform duration-500">
                  {card.icon}
                </div>
                <span className="text-xs font-medium tracking-wide bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full border border-zinc-700/50">
                  {card.badge}
                </span>
              </div>

              {/* Bottom Row: Text Typography Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-semibold mb-2 text-zinc-100 group-hover:text-white flex items-center gap-1">
                  {card.title}
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-y-1 translate-x-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300 text-zinc-400" />
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed max-w-xl">
                  {card.desc}
                </p>
              </div>

              {/* High-End Background Radial Glow Accent */}
              <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-zinc-700/5 blur-[80px] rounded-full group-hover:bg-zinc-500/10 transition-all duration-700" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Features;