"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [isLogin, setIsLogin] = useState(false); // Login ወይም Sign Up መለያ
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    
    if (isLogin) {
      // 🚀 ነባር ተጠቃሚ ከሆነ በቀጥታ ወደ ዳሽቦርድ ይገባል (ቋንቋውን EN አድርገን)
      router.push("/dashboard?lang=EN");
    } else {
      // 🚀 አዲስ ተጠቃሚ ከሆነ መጀመሪያ ስሙንና ኢሜሉን በ localStorage አስቀምጠን ወደ Quiz እንልካለን
      localStorage.setItem("tm_user_name", name || "Trader");
      localStorage.setItem("tm_user_email", email);
      router.push("/quiz?lang=EN");
    }
  };

  return (
    <main className="min-h-screen bg-black text-white font-sans flex flex-col items-center justify-center p-4 bg-gradient-to-b from-black via-[#0f0813] to-[#070b19]">
      <div className="max-w-md w-full text-center space-y-8 p-8 rounded-3xl bg-gray-900/40 border border-gray-800/80 backdrop-blur-xl shadow-2xl animate-fade-in">
        
        {/* Logo */}
        <div className="space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-600 text-black text-2xl font-black shadow-lg">
            TM
          </div>
          <h1 className="text-3xl font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500 mt-2">
            TradeMind AI
          </h1>
          <p className="text-gray-400 text-[11px] tracking-wide uppercase font-medium">
            Your Ultimate Trading Psychology Companion
          </p>
        </div>

        {/* 🔄 Login / Sign Up Tabs */}
        <div className="grid grid-cols-2 p-1 bg-black/60 border border-gray-800 rounded-xl">
          <button 
            type="button" 
            onClick={() => setIsLogin(false)} 
            className={`py-2 text-xs font-bold rounded-lg transition-all ${!isLogin ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow" : "text-gray-400 hover:text-white"}`}
          >
            Create Account (Sign Up)
          </button>
          <button 
            type="button" 
            onClick={() => setIsLogin(true)} 
            className={`py-2 text-xs font-bold rounded-lg transition-all ${isLogin ? "bg-gradient-to-r from-amber-500 to-yellow-600 text-black shadow" : "text-gray-400 hover:text-white"}`}
          >
            Welcome Back (Login)
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          {!isLogin && (
            <div>
              <label className="text-xs font-semibold text-gray-400 block mb-1.5 px-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-all"
                required={!isLogin}
              />
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-gray-400 block mb-1.5 px-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full bg-black/60 border border-gray-800 rounded-xl px-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500 transition-all"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-amber-500 via-amber-600 to-yellow-600 text-black font-bold py-3.5 rounded-xl text-sm tracking-wide shadow-lg hover:opacity-95 transition-all"
          >
            {isLogin ? "Login Now 🚀" : "Get Started 🚀"}
          </button>
        </form>

        <p className="text-[10px] text-gray-600">
          {isLogin ? "Your trading logs and chat history will be automatically loaded." : "By entering, you connect with an AI tailored specifically for traders."}
        </p>
      </div>
    </main>
  );
}