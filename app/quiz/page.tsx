"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";

// 📦 ዋናው የኩዊዝ ይዘት
function QuizContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [lang, setLang] = useState<"EN" | "AM">("EN");

  useEffect(() => {
    const urlLang = searchParams.get("lang");
    if (urlLang === "AM") setLang("AM");
  }, [searchParams]);

  return (
    <main className="min-h-screen bg-black text-gray-100 flex flex-col items-center justify-center p-6 bg-gradient-to-b from-black via-[#0b0c16] to-[#04050a]">
      <div className="max-w-md w-full bg-gray-900/50 border border-gray-800 p-8 rounded-2xl text-center backdrop-blur-md">
        <h1 className="text-2xl font-bold text-amber-400 mb-4">
          {lang === "AM" ? "የስነ-ልቦና ኩዊዝ" : "Psychology Quiz"}
        </h1>
        <p className="text-xs text-gray-400 mb-6 leading-relaxed">
          {lang === "AM" 
            ? "ይህ የትሬዲንግ ስነ-ልቦና መለኪያ ኩዊዝ በቅርቡ ዝግጁ ይሆናል። አሁን ወደ ዋናው ዳሽቦርድ በመሄድ ትሬድዎን መመዝገብ ይችላሉ።"
            : "The trading psychology check-up quiz feature is coming soon. For now, please head over to your main workspace dashboard."}
        </p>
        <button 
          onClick={() => router.push(`/dashboard?lang=${lang}`)}
          className="bg-gradient-to-r from-amber-500 to-yellow-600 text-black text-xs font-bold px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
        >
          {lang === "AM" ? "ወደ ዳሽቦርድ ተመለስ" : "Go to Dashboard"}
        </button>
      </div>
    </main>
  );
}

// 📦 እዚህም ጋር በ Suspense ጠቅልለነዋል!
export default function Quiz() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-amber-400 flex items-center justify-center text-sm">Loading Quiz...</div>}>
      <QuizContent />
    </Suspense>
  );
}