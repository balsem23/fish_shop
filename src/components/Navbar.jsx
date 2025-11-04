import { useState } from "react";
import { ShoppingCart, User, Menu, X, Fish, Search } from "lucide-react";
import React from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
        <div className="rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-lg">
          <div className="px-4 sm:px-6 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">
                {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-xl bg-cyan-300/20 border border-cyan-200/30 grid place-items-center">
                  <Fish className="w-5 h-5" />
                </div>
                <span className="font-semibold tracking-tight">FishShop</span>
              </div>
            </div>

            <nav className="hidden lg:flex items-center gap-6 text-sm">
              {["Home", "Category", "About Us", "Contact"].map((l) => (
                <a key={l} href="#" className="text-slate-200/90 hover:text-white transition">
                  {l}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                <Search className="w-4 h-4 opacity-70" />
                <input
                  placeholder="Search fish…"
                  className="bg-transparent outline-none placeholder:text-slate-300/60 text-sm"
                />
              </div>
              <button className="rounded-xl px-3 py-2 bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/30 flex items-center gap-2">
                <ShoppingCart className="w-4 h-4" /> <span className="text-sm">Cart</span>
              </button>
              <button className="rounded-xl px-3 py-2 bg-white/10 hover:bg-white/20 border border-white/15 flex items-center gap-2">
                <User className="w-4 h-4" /> <span className="text-sm">Login</span>
              </button>
            </div>
          </div>

          {/* mobile menu */}
          <div className={`lg:hidden overflow-hidden transition-[max-height] duration-300 ${open ? "max-h-48" : "max-h-0"}`}>
            <div className="px-6 pb-4 flex flex-col gap-3 text-sm">
              {["Home", "Category", "About Us", "Contact"].map((l) => (
                <a key={l} href="#" className="text-slate-200/90 hover:text-white transition">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
