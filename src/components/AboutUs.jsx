import React from "react";

const features = [
  {
    title: "Free & Fast Delivery",
    blurb:
      "Get your fresh seafood delivered straight from the sea to your door — fast and free for all orders above €30.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 7h11v10H3z" />
        <path d="M14 9h4l3 3v5h-7z" />
        <circle cx="7.5" cy="18.5" r="1.5" />
        <circle cx="17.5" cy="18.5" r="1.5" />
      </svg>
    ),
    badge: "Free over €30",
  },
  {
    title: "100% Fresh Seafood",
    blurb:
      "We guarantee the freshest catch, sourced daily from trusted fishermen to ensure top-quality seafood for your table.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 12c4-6 14-6 18 0-4 6-14 6-18 0z" />
        <circle cx="9.5" cy="12" r="1" />
      </svg>
    ),
  },
  {
    title: "Best Marketplace Prices",
    blurb:
      "Enjoy premium seafood at the best prices on the market — premium taste without the premium markup.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M3 10h18M6 6h12m-9 8v6m6-6v6" />
      </svg>
    ),
  },
  {
    title: "24/7 Customer Support",
    blurb:
      "Our dedicated support team is available 24/7 to answer your questions and assist with your order.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 10a8 8 0 1116 0v6a2 2 0 01-2 2h-3l-3 3v-3H8a2 2 0 01-2-2v-6z" />
      </svg>
    ),
  },
];

export default function AboutUs() {
  return (
    <section id="about" className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-24">
      <div className="relative rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-6 shadow-2xl overflow-hidden">
        <div className="pointer-events-none absolute left-0 right-0 -top-6 h-12 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent blur-xl" />

        <header className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight text-slate-100">About Us</h2>
          <p className="text-slate-300/80 mt-2">
            From morning catch to midnight cravings — ocean-fresh quality with service you can trust.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <article
              key={f.title}
              className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 p-5 hover:bg-white/[0.07] transition shadow-sm"
            >
              <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span
                    key={i}
                    className="absolute bottom-0 left-[50%] w-2 h-2 rounded-full bg-cyan-300/40 animate-bubble"
                    style={{
                      left: `${10 + i * 12}%`,
                      animationDelay: `${i * 0.3}s`,
                      animationDuration: `${2 + Math.random() * 2}s`,
                    }}
                  />
                ))}
              </div>

              <div className="mb-3 flex items-center gap-3 relative z-10">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-900/50 to-cyan-700/40 text-cyan-300 ring-1 ring-cyan-300/20">
                  {f.icon}
                </span>
                {f.badge && (
                  <span className="text-xs font-medium rounded-full px-2.5 py-1 bg-emerald-500/15 text-emerald-300 ring-1 ring-emerald-400/20">
                    {f.badge}
                  </span>
                )}
              </div>

              <h3 className="text-base font-semibold text-slate-100 relative z-10">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate-300/80 relative z-10">{f.blurb}</p>

              <span className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-cyan-300/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
