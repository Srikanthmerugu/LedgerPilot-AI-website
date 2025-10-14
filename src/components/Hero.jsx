import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiChevronRight, FiPlay, FiArrowRight, FiUsers } from "react-icons/fi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AnimatedBeam from "../ui/AnimatedBeam";
import DemoModal from "./DemoModal";
import { useNavigate } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const navigate = useNavigate();
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [idx, setIdx] = useState(0);

  const heroRef = useRef(null);
  const bgRef = useRef(null);
  const imageRef = useRef(null);
  const titleWordRef = useRef(null);
  const descRef = useRef(null);
  const floatingElementsRef = useRef([]);

  // Enable smooth scrolling globally
  useEffect(() => {
    // Add smooth scroll behavior to the entire document
    document.documentElement.style.scrollBehavior = "smooth";
    
    // Force smooth scrolling for all browsers
    const originalScrollTo = window.scrollTo;
    window.scrollTo = function(options) {
      if (typeof options === 'object' && (options.behavior === 'smooth' || options.behavior === undefined)) {
        options.behavior = 'smooth';
      }
      return originalScrollTo.call(this, options);
    };

    return () => {
      document.documentElement.style.scrollBehavior = "";
      window.scrollTo = originalScrollTo;
    };
  }, []);

  const features = useMemo(
    () => [
      {
        title: "Dashboard",
        description: "Financial Overview & Key KPIs",
        icon: "📊",
        color: "from-blue-600 to-cyan-500",
        stats: {
          a: "$2.4M",
          aLabel: "Revenue",
          b: "+18.2%",
          bLabel: "Growth",
          perf: "92%",
          perfW: "92%",
          perfGrad: "linear-gradient(90deg, #2563eb, #06b6d4)",
        },
      },
      {
        title: "Financial Reports",
        description: "Core & Custom Reports",
        icon: "📈",
        color: "from-green-600 to-emerald-500",
        stats: {
          a: "15+",
          aLabel: "Reports",
          b: "Real-time",
          bLabel: "Updates",
          perf: "87%",
          perfW: "87%",
          perfGrad: "linear-gradient(90deg, #059669, #10b981)",
        },
      },
      {
        title: "Forecasting & Scenario",
        description: "Advanced Planning Tools",
        icon: "🔮",
        color: "from-purple-600 to-pink-500",
        stats: {
          a: "98%",
          aLabel: "Accuracy",
          b: "+32%",
          bLabel: "Faster",
          perf: "95%",
          perfW: "95%",
          perfGrad: "linear-gradient(90deg, #7c3aed, #ec4899)",
        },
      },
      {
        title: "Budgeting",
        description: "Smart Budget Management",
        icon: "💰",
        color: "from-orange-600 to-yellow-500",
        stats: {
          a: "85%",
          aLabel: "Efficiency",
          b: "-15%",
          bLabel: "Costs Saved",
          perf: "78%",
          perfW: "78%",
          perfGrad: "linear-gradient(90deg, #ea580c, #eab308)",
        },
      },
    ],
    []
  );

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % features.length), 3500);
    return () => clearInterval(t);
  }, [features.length]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Optimize animations for performance
      gsap.to(bgRef.current, {
        backgroundPosition: "60% 40%",
        duration: 24,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        imageRef.current,
        { scale: 0.96, opacity: 0, y: 20 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power3.out",
          delay: 0.2,
        }
      );
      
      gsap.to(imageRef.current, {
        y: -12,
        duration: 4.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
      });

      // Optimize floating elements with will-change
      floatingElementsRef.current.forEach((el, index) => {
        if (el) {
          el.style.willChange = "transform, opacity";
          gsap.to(el, {
            y: -20,
            x: index % 2 === 0 ? 10 : -10,
            rotation: index % 2 === 0 ? 5 : -5,
            duration: 8 + index * 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: index * 0.5,
          });
        }
      });

      gsap.to(".pulse-dot", {
        scale: 1.3,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
        ease: "sine.inOut"
      });

      // Add smooth scroll trigger for the entire section
      gsap.to(heroRef.current, {
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
          onUpdate: (self) => {
            // Subtle parallax effect for background
            if (bgRef.current) {
              bgRef.current.style.transform = `translateY(${self.progress * 20}px)`;
            }
          }
        }
      });

    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!titleWordRef.current) return;
    const el = titleWordRef.current;
    const text = features[idx].title;
    el.innerHTML = "";
    const frag = document.createDocumentFragment();
    [...text].forEach((ch, i) => {
      const s = document.createElement("span");
      s.textContent = ch;
      s.style.display = "inline-block";
      s.style.transform = "translateY(0.6em)";
      s.style.opacity = "0";
      frag.appendChild(s);
    });
    el.appendChild(frag);
    gsap.to(el.children, {
      y: 0,
      opacity: 1,
      duration: 0.7,
      ease: "power3.out",
      stagger: 0.03,
    });
  }, [idx, features]);

  useEffect(() => {
    if (!descRef.current) return;
    gsap.fromTo(
      descRef.current,
      { y: 12, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
    );
  }, [idx]);

  const pills = [
    { icon: "🤖", text: "AI-Powered Insights" },
    { icon: "📊", text: "Real-Time Analytics" },
    { icon: "🔒", text: "Bank-Grade Security" },
  ];

  const ariaHeading = `Transform Your ${features[idx].title} ${features[idx].description}`;

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-indigo-50 smooth-scroll"
      style={{ 
        willChange: 'transform',
        backfaceVisibility: 'hidden'
      }}
    >
      <div
        ref={bgRef}
        className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-blue-50 bg-[size:400%_400%] transition-transform duration-100"
        aria-hidden="true"
        style={{ 
          willChange: 'transform, background-position',
          backfaceVisibility: 'hidden'
        }}
      />
      
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div 
          ref={el => floatingElementsRef.current[0] = el}
          className="absolute top-20 left-10 w-72 h-72 bg-yellow-400/20 rounded-full blur-3xl floating-element"
          style={{ willChange: 'transform' }}
        ></div>
        <div 
          ref={el => floatingElementsRef.current[1] = el}
          className="absolute bottom-20 right-10 w-96 h-96 bg-blue-950/10 rounded-full blur-3xl floating-element"
          style={{ willChange: 'transform' }}
        ></div>
        <div 
          ref={el => floatingElementsRef.current[2] = el}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-green-700/5 rounded-full blur-3xl floating-element"
          style={{ willChange: 'transform' }}
        ></div>
        <div 
          ref={el => floatingElementsRef.current[3] = el}
          className="absolute top-1/4 right-1/4 w-48 h-48 bg-purple-500/5 rounded-full blur-2xl floating-element"
          style={{ willChange: 'transform' }}
        ></div>
        <div 
          ref={el => floatingElementsRef.current[4] = el}
          className="absolute bottom-1/3 left-1/4 w-56 h-56 bg-cyan-500/5 rounded-full blur-2xl floating-element"
          style={{ willChange: 'transform' }}
        ></div>

        <div 
          className="absolute inset-0 bg-[linear-gradient(rgba(20,29,56,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(20,29,56,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"
          style={{ willChange: 'transform' }}
        ></div>
        
        <div className="pulse-dot absolute top-40 right-40 w-4 h-4 bg-yellow-400/30 rounded-full" style={{ willChange: 'transform, opacity' }}></div>
        <div className="pulse-dot absolute bottom-40 left-40 w-3 h-3 bg-green-700/30 rounded-full" style={{ willChange: 'transform, opacity' }}></div>
        <div className="pulse-dot absolute top-60 left-60 w-2 h-2 bg-blue-950/20 rounded-full" style={{ willChange: 'transform, opacity' }}></div>
      </div>

      <div className="grid max-w-7xl w-full px-6 md:px-8 py-7 lg:grid-cols-2 gap-16 items-center z-10">
        <div className="space-y-6 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 rounded-full bg-yellow-400/15 px-4 py-2 border border-yellow-400/20">
            <span className="w-2 h-2 bg-green-700 rounded-full pulse-dot" style={{ willChange: 'transform, opacity' }}></span>
            <span className="text-blue-950 text-sm font-semibold">
              AI-Powered Financial Intelligence
            </span>
          </div>

          <div className="space-y-4">
            <h1
              className="text-3xl md:text-4xl lg:text-4xl xl:text-4xl font-bold leading-tight text-blue-950"
              aria-label={ariaHeading}
            >
              Transform Your{" "}
              <span className="relative inline-block">
                <span
                  className="bg-gradient-to-r from-yellow-400 via-yellow-500 to-blue-950 bg-clip-text text-yellow-500 mb-0 pb-0"
                  ref={titleWordRef}
                  aria-hidden="true"
                />
              </span>{" "}
              <span
                ref={descRef}
                style={{
                  width: features[idx].stats.perfW,
                  color: features[idx].stats.perfGrad,
                }}
              >
                {features[idx].description}
              </span>
            </h1>
          </div>

          <p className="text-blue-950/90 max-w-xl mx-auto lg:mx-0 text-l md:text-xl leading-relaxed tracking-wide">
            Gain a competitive edge with <span className="font-bold text-yellow-400">AI-powered</span> real-time insights, automated reporting, and advanced forecasting. Harness the power of <span className="font-extrabold text-blue-950 bg-yellow-100/50 px-1 rounded">Artificial Intelligence</span> to make smarter, faster decisions.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={() => navigate("/all-service")}
              className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-yellow-400 px-8 py-4 text-blue-950 font-bold shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300 hover:bg-yellow-500 border-2 border-transparent hover:border-yellow-600/30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-400/60"
            >
              Explore Services
              <FiChevronRight className="text-xl transition-transform group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => setIsDemoOpen(true)}
              className="group inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-blue-950/20 bg-white/80 px-8 py-4 font-semibold text-blue-950 shadow-md backdrop-blur-sm hover:-translate-y-0.5 transition-all duration-300 hover:bg-blue-950 hover:text-white hover:border-blue-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-950/50"
            >
              <FiPlay className="text-lg" />
              Live Demo
            </button>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end relative">
          <div ref={imageRef} className="relative w-full max-w-lg" style={{ willChange: 'transform' }}>
            <div className="relative rounded-3xl bg-white/90 backdrop-blur-sm border border-white/60 shadow-2xl p-6 transition-transform duration-500 hover:-translate-y-1">
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center shadow-lg">
                <FiArrowRight className="text-blue-950 text-sm" />
              </div>

              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-700 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                <div className="w-3 h-3 bg-blue-950/30 rounded-full"></div>
              </div>

              <div className="mt-4">
                <AnimatedBeam />

                <div className="mt-4">
                  <div className="flex justify-between text-blue-950/70 text-xs mb-1">
                    <span>Performance</span>
                    <span>{features[idx].stats.perf}</span>
                  </div>
                  <div className="w-full bg-indigo-50 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-500"
                      style={{
                        width: features[idx].stats.perfW,
                        background: features[idx].stats.perfGrad,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-green-700/10 rounded-2xl blur-sm border border-green-700/5 floating-element" style={{ willChange: 'transform' }}></div>
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-yellow-400/10 rounded-3xl blur-sm border border-yellow-400/5 floating-element" style={{ willChange: 'transform' }}></div>

            <div className="absolute -bottom-16 right-5 rounded-2xl py-3 px-2 shadow-lg border border-white/60">
              <div className="flex flex-wrap justify-center lg:justify-start gap-2">
                {pills.map((p) => (
                  <div
                    key={p.text}
                    className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-2 rounded-full border border-blue-950/10 shadow-sm animate-pulse"
                  >
                    <span aria-hidden="true">{p.icon}</span>
                    <span className="text-blue-950 text-[10px] font-medium">
                      {p.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <DemoModal isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
    </section>
  );
}