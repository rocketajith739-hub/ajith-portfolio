// components/Hero.jsx
import React, { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas } from "@react-three/fiber";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Loader from './Loader';
import { Bird, Island, Plane, Sky } from "../models";
import sakura from "../assets/sakura.mp3";
import { soundoff, soundon } from "../assets/icons";

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
  const audioRef = useRef(new Audio(sakura));
  audioRef.current.volume = 0.4;
  audioRef.current.loop = true;

  const [currentStage, setCurrentStage] = useState(1);
  const [isRotating, setIsRotating] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  // Refs for GSAP animations
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const descRef = useRef(null);
  const buttonsRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isPlayingMusic) {
      audioRef.current.play();
    } else {
      audioRef.current.pause();
    }

    return () => {
      audioRef.current.pause();
    };
  }, [isPlayingMusic]);

  // GSAP Animations
  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Animate content on load
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    )
    .fromTo(subtitleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.5"
    )
    .fromTo(descRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8 },
      "-=0.5"
    )
    .fromTo(buttonsRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 0.8 },
      "-=0.5"
    );

    // Parallax effect on scroll
    gsap.to(contentRef.current, {
      scrollTrigger: {
        trigger: contentRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
      y: -100,
      opacity: 0.8,
    });

    // Floating animation for decorative elements
    gsap.to(".floating-element", {
      y: -20,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
      stagger: 0.2
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const adjustBiplaneForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [1.5, 1.5, 1.5];
      screenPosition = [0, -1.5, 0];
    } else {
      screenScale = [3, 3, 3];
      screenPosition = [0, -4, -4];
    }

    return [screenScale, screenPosition];
  };

  const adjustIslandForScreenSize = () => {
    let screenScale, screenPosition;

    if (window.innerWidth < 768) {
      screenScale = [0.7, 0.7, 0.7];
      screenPosition = [0, -6.5, -43.4];
    } else {
      screenScale = [1, 1, 1];
      // Position island to the right side
      screenPosition = [15, -6.5, -43.4];
    }

    return [screenScale, screenPosition];
  };

  const [biplaneScale, biplanePosition] = adjustBiplaneForScreenSize();
  const [islandScale, islandPosition] = adjustIslandForScreenSize();

  return (
    <section id="home" className='w-full h-screen relative overflow-hidden'>
      {/* Main Canvas with all 3D models */}
      <Canvas
        className={`absolute inset-0 w-full h-full bg-transparent ${
          isRotating ? "cursor-grabbing" : "cursor-grab"
        }`}
        camera={{ near: 0.1, far: 1000 }}
      >
        <Suspense fallback={<Loader />}>
          <directionalLight position={[1, 1, 1]} intensity={2} />
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 5, 10]} intensity={2} />
          <spotLight
            position={[0, 50, 10]}
            angle={0.15}
            penumbra={1}
            intensity={2}
          />
          <hemisphereLight
            skyColor='#b1e1ff'
            groundColor='#000000'
            intensity={1}
          />

          {/* Background Models */}
          <Sky isRotating={isRotating} />
          <Bird />
          <Plane
            isRotating={isRotating}
            position={biplanePosition}
            rotation={[0, 20.1, 0]}
            scale={biplaneScale}
          />

          {/* Island positioned on the right */}
          <Island
            isRotating={isRotating}
            setIsRotating={setIsRotating}
            setCurrentStage={setCurrentStage}
            position={islandPosition}
            rotation={[0.1, 4.7077, 0]}
            scale={islandScale}
          />
        </Suspense>
      </Canvas>

      {/* Content Overlay - Left Side */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="container mx-auto px-4 h-full flex items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
            {/* Left Side - Content */}
            <div ref={contentRef} className="pointer-events-auto z-10">
              <div className="max-w-xl">
                <h1 
                  ref={titleRef}
                  className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
                >
                  AJITH KUMAR V
                </h1>
                <h2 
                  ref={subtitleRef}
                  className="text-2xl md:text-3xl font-semibold text-gray-700 mb-8"
                >
                  Full-Stack Web Developer
                </h2>
                <p 
                  ref={descRef}
                  className="text-lg md:text-xl text-gray-600 mb-10"
                >
                  Building scalable, responsive applications with modern technologies like React.js, PHP, and MySQL.
                  Passionate about clean UI/UX and efficient backend logic.
                </p>
                <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-4">
                  <button 
                    onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                  >
                    View My Work
                  </button>
                  <button 
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="px-8 py-3 border-2 border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50 transition-all duration-300 hover:shadow-lg transform hover:-translate-y-1"
                  >
                    Get In Touch
                  </button>
                </div>

                {/* Animated decorative elements */}
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-indigo-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 floating-element"></div>
                <div className="absolute -top-20 left-40 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 floating-element"></div>
              </div>
            </div>

            {/* Right Side - Reserved for Island Model */}
            <div className="hidden lg:block">
              {/* Island appears here via Canvas positioning */}
            </div>
          </div>
        </div>
      </div>

      {/* Sound Control */}
      <div className='absolute bottom-4 left-4 z-20'>
        <img
          src={!isPlayingMusic ? soundoff : soundon}
          alt='jukebox'
          onClick={() => setIsPlayingMusic(!isPlayingMusic)}
          className='w-12 h-12 cursor-pointer object-contain hover:scale-110 transition-transform duration-200'
        />
      </div>

      {/* Stage Indicator */}
      <div className='absolute bottom-4 right-4 z-20'>
        <div className='bg-white/80 backdrop-blur-sm px-4 py-2 rounded-lg shadow-lg'>
          <p className='text-sm font-medium text-gray-700'>
            Stage: {currentStage || 1}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;