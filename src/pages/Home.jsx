import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import LoginCard from "../components/LoginCard";
import CartCard from "../components/CartCard";
import React, { useLayoutEffect, useRef, useState } from "react";
import AboutUs from "../components/AboutUs";
import BackgroundFishLayer from "../components/BackgroundFishLayer";
import ContactUs from "../components/ContactUs"; // ✅ new import

export default function Home() {
  const heroRef = useRef(null);
  const [heroH, setHeroH] = useState(0);

  // measure Hero height so the background starts right after it
  useLayoutEffect(() => {
    const update = () => {
      if (!heroRef.current) return;
      setHeroH(heroRef.current.getBoundingClientRect().height);
    };
    update();
    const ro = new ResizeObserver(update);
    if (heroRef.current) ro.observe(heroRef.current);
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="min-h-screen text-slate-100 bg-[#060B18] overflow-x-hidden">
      <Navbar />

      <main className="relative">
        {/* Hero (measured to offset the background layer) */}
        <div ref={heroRef}>
          <Hero />
        </div>

        {/* Global blurry fish background between blue page bg and all sections */}
        <BackgroundFishLayer topOffset={heroH} />

        {/* Foreground content */}
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 -mt-24 pb-24">
          <section
            id="trending"
            className="relative rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 shadow-2xl"
          >
            <h2 className="text-2xl font-semibold tracking-tight mb-3">Trending Fishes</h2>
            <p className="text-slate-300/80 mb-6">
              Hand-picked selection fresh from the sea. Add to cart and we deliver on ice.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <article
                  key={i}
                  className="group rounded-2xl bg-white/5 border border-white/10 overflow-hidden hover:bg-white/[0.07] transition"
                >
                  <div className="aspect-[4/3] bg-gradient-to-tr from-sky-900/60 to-cyan-700/40 relative">
                    <div className="absolute inset-0 opacity-40 group-hover:opacity-60 transition sea-sheen" />
                    <div className="absolute inset-0 grid place-items-center">
                      <span className="opacity-75">🐟</span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Atlantic Salmon</h3>
                      <p className="text-sm text-slate-300/80">1 kg — Fresh</p>
                    </div>
                    <button className="inline-flex items-center gap-2 rounded-xl px-3 py-1.5 bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/30">
                      Add
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <aside className="relative z-10 lg:sticky lg:top-28 h-fit space-y-6">
            <LoginCard />
            <CartCard />
          </aside>
        </div>

        {/* About Us Section */}
        <div className="relative z-10 mt-8 sm:mt-12">
          <AboutUs />
        </div>

        {/* Contact Us Section */}
        <div className="relative z-10 mt-12">
          <ContactUs /> {/* ✅ new section added */}
        </div>
      </main>
    </div>
  );
}
