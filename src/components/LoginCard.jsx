import React from "react";

export default function LoginCard() {
  return (
    <div className="rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 p-5 shadow-xl">
      <h3 className="text-lg font-semibold mb-1">Welcome back</h3>
      <p className="text-slate-300/80 text-sm mb-4">Sign in to manage your orders and saved items.</p>
      <form className="space-y-3">
        <input type="email" placeholder="Email" className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 outline-none" />
        <input type="password" placeholder="Password" className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/15 outline-none" />
        <button className="w-full rounded-xl px-4 py-2 bg-cyan-400/20 hover:bg-cyan-400/30 border border-cyan-300/30">
          Login
        </button>
      </form>
    </div>
  );
}
