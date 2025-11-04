import { ShoppingCart } from "lucide-react";
import React from "react";

export default function CartCard() {
  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-5 shadow-xl">
      <h3 className="text-lg font-semibold mb-1 flex items-center gap-2">
        <ShoppingCart className="w-4 h-4" /> Cart
      </h3>
      <p className="text-slate-300/80 text-sm mb-4">
        You have <span className="text-white">0</span> items.
      </p>
      <button className="w-full rounded-xl px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/15">
        Go to checkout
      </button>
    </div>
  );
}
