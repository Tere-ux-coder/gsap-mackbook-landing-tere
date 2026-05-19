import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Center, Stage } from '@react-three/drei';
import Model from './Macbook';

const Test3D = () => {
  // State to track the active color chosen by the user
  // Space Black = #2e3033, Silver = #e3e4e5
  const [activeColor, setActiveColor] = useState('#2e3033');

  return (
    <section className="w-full bg-zinc-950 my-10 rounded-3xl overflow-hidden border border-zinc-800/80 relative flex flex-col items-center p-6">
      
      {/* 3D Canvas Viewport - Fully Responsive Box */}
      <div className="w-full h-[280px] sm:h-[350px] md:h-[420px] relative block">
        <Canvas
          resize={{ scroll: false }}
          // 💡 Pro Settings: gl enables crystal clear glass/metal rendering properties
          gl={{ antialias: true, alpha: false, preserveDrawingBuffer: true }}
          camera={{ fov: 35, position: [0, 0, 5] }} // Slightly tighter view for a premium look
          className="w-full h-full"
        >
          <Suspense fallback={null}>
            {/* 💡 Upgraded Stage: 'studio' preset provides realistic Apple-style lighting reflections */}
            <Stage 
              environment="studio" 
              intensity={1.2} // Brightened up the metallic textures
              contactShadow={{ resolution: 1024, blur: 2 }} // Crisp, realistic soft shadow under the Mac
              adjustCamera={true}
            >
              <Center>
                <Model color={activeColor} />
              </Center>
            </Stage>
          </Suspense>
          
          {/* Slowed down rotation for a luxurious, slow-motion feel */}
          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={6.9} />
        </Canvas>
      </div>

      {/* Upgraded Interactive Color Selection Dock */}
      <div className="mt-6 bg-zinc-900 px-6 py-3 rounded-full border border-zinc-800 flex items-center gap-6 shadow-inner z-20">
        <span className="text-xs font-medium text-zinc-400 tracking-wider uppercase">Finish:</span>
        
        <div className="flex gap-4">
          {/* Space Black Button */}
          <button 
            onClick={() => setActiveColor('#2e3033')}
            className={`w-6 h-6 rounded-full border-2 transition-all duration-300 relative ${activeColor === '#2e3033' ? 'border-white scale-110' : 'border-transparent'}`}
            style={{ backgroundColor: '#2e3033' }}
            title="Space Black"
          />
          
          {/* Silver Button */}
          <button 
            onClick={() => setActiveColor('#e3e4e5')}
            className={`w-6 h-6 rounded-full border-2 transition-all duration-300 relative ${activeColor === '#e3e4e5' ? 'border-white scale-110' : 'border-transparent'}`}
            style={{ backgroundColor: '#e3e4e5' }}
            title="Silver"
          />
        </div>
      </div>

    </section>
  );
};

export default Test3D;