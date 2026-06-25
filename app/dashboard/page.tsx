"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";

interface Trade {
  id: number;
  pair: string;
  type: "WIN" | "LOSS";
  amount: number;
  riskReward: string;
  psychologyNote: string;
}

interface Message {
  id: number;
  sender: "USER" | "AI";
  text: string;
}

// 📦 ዋናው የዳሽቦርድ ይዘት እዚህ ውስጥ ገብቷል
function DashboardContent() {
  const searchParams = useSearchParams();
  const [lang, setLang] = useState<"EN" | "AM" >("EN");
  const [userName, setUserName] = useState("Trader");

  const [balance, setBalance] = useState(10000);
  const [psychScore, setPsychScore] = useState(85);
  const [stratScore, setStratScore] = useState(75);
  const [winRate, setWinRate] = useState(50);

  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const [trades, setTrades] = useState<Trade[]>([]);

  const [pair, setPair] = useState("");
  const [type, setType] = useState<"WIN" | "LOSS">("WIN");
  const [amount, setAmount] = useState("");
  const [riskReward, setRiskReward] = useState("");
  const [note, setNote] = useState("");
  
  const [aiAdvice, setAiAdvice] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    const urlLang = searchParams.get("lang");
    const activeLang = urlLang === "AM" ? "AM" : "EN";
    setLang(activeLang);

    const storedName = localStorage.getItem("tm_user_name") || "Trader";
    setUserName(storedName);

    const storedBalance = localStorage.getItem("tm_balance");
    const storedPsych = localStorage.getItem("tm_psych_score");
    const storedStrat = localStorage.getItem("tm_strat_score");
    const storedTrades = localStorage.getItem("tm_trades");
    const storedChat = localStorage.getItem("tm_chat_history");

    if (storedBalance) setBalance(Number(storedBalance));
    if (storedPsych) setPsychScore(Number(storedPsych));
    if (storedStrat) setStratScore(Number(storedStrat));
    
    if (storedTrades) {
      const parsedTrades = JSON.parse(storedTrades);
      setTrades(parsedTrades);
      if (parsedTrades.length > 0) {
        const wins = parsedTrades.filter((t: Trade) => t.type === "WIN").length;
        setWinRate(Math.round((wins / parsedTrades.length) * 100));
      }
    }

    if (storedChat) {
      setChatMessages(JSON.parse(storedChat));
    } else {
      const initialGreeting = activeLang === "AM" 
        ? [{ id: 1, sender: "AI", text: `ሰላም ${storedName} ወንድሜ! እንዴት ነህ? ዛሬ ገበያው እንዴት ነበር? እንደ እውነተኛ የልብ ጓደኛህ የምትነግረኝን ማንኛውንም የትሬዲንግ ስሜትህን ለመስማት ዝግጁ ነኝ። አውራኝ!` }]
        : [{ id: 1, sender: "AI", text: `Hello ${storedName} my brother! How are you doing? How was the market today? I'm here as your real trading best friend. Tell me whatever you are feeling right now. I am listening!` }];
      setChatMessages(initialGreeting as Message[]);
    }
  }, [searchParams]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    const userMsg: Message = { id: Date.now(), sender: "USER", text: inputMessage };
    const updatedMessages = [...chatMessages, userMsg];
    setChatMessages(updatedMessages);
    localStorage.setItem("tm_chat_history", JSON.stringify(updatedMessages));

    const currentInput = inputMessage.toLowerCase();
    setInputMessage("");
    setIsTyping(true);

    setTimeout(() => {
      let aiReply = "";
      if (lang === "AM") {
        if (currentInput.includes("fomo") || currentInput.includes("ቸኮልኩ") || currentInput.includes("አመለጠኝ")) {
          aiReply = "ወንድሜ ፍጹም ይገባኛል፣ ያ ስሜት እኮ ሁላችንንም ያሳብደናል። ገበያው እያመለጠህ የመሰለህ ስሜት ውሸት ነው። እረፍት ወስደህ ሻይ ጠጣና ተመለስ፣ ነገ ከእኔ ጋር አዲስ እድል እንፈልጋለን። ተረጋጋ!";
          const score = Math.max(30, psychScore - 10); setPsychScore(score); localStorage.setItem("tm_psych_score", String(score));
        } else if (currentInput.includes("ከሰራሁ") || currentInput.includes("loss") || currentInput.includes("አጣሁ")) {
          aiReply = "አይዞህ! መክሰር ህመም እንዳለው አውቃለሁ፣ እኔ እዚህ ያለሁት ላቅፍህና ላበረታታህ ነው። አካውንትህ እስካልጠፋ ድረስ ይህ ኪሳራ ትምህርትህ ነው። ዛሬ ትሬዲንግ አቁምና ዘና በል ወንድሜ。";
        } else {
          aiReply = "እሺ የኔ ጓደኛ፣ ሃሳብህን ስላካፈልከኝ ደስ ብሎኛል። በትሬዲንግ ጉዞህ ላይ ሁሌም አብሬህ ነኝ。 ሌላ ምን የተሰማህ ነገር አለ?";
        }
      } else {
        if (currentInput.includes("fomo") || currentInput.includes("rushed") || currentInput.includes("missed")) {
          aiReply = "My brother, I completely understand. That feeling drives all of us crazy sometimes. The market isn't leaving you behind. Go take a short break, grab a coffee, and come back calm. We will attack tomorrow together!";
          const score = Math.max(30, psychScore - 10); setPsychScore(score); localStorage.setItem("tm_psych_score", String(score));
        } else if (currentInput.includes("lost") || currentInput.includes("loss") || currentInput.includes("blew")) {
          aiReply = "Keep your head up! I know losing hurts, but I'm here to support you. As long as your account is safe, this loss is just a lesson. Close the charts for today, brother.";
        } else {
          aiReply = "Thanks for sharing this with me, my brother. I am standing by your side through this entire trading journey. What else is on your mind?";
        }
      }

      const finalMessages = [...updatedMessages, { id: Date.now() + 1, sender: "AI", text: aiReply } as Message];
      setChatMessages(finalMessages);
      localStorage.setItem("tm_chat_history", JSON.stringify(finalMessages));
      setIsTyping(false);
    }, 1200);
  };

  const handleAddTrade = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pair || !amount) return;

    const tradeAmount = Number(amount);
    const newBalance = type === "WIN" ? balance + tradeAmount : balance - tradeAmount;
    setBalance(newBalance);
    localStorage.setItem("tm_balance", String(newBalance));

    const newTrade: Trade = {
      id: Date.now(),
      pair,
      type,
      amount: tradeAmount,
      riskReward,
      psychologyNote: note
    };

    const updatedTrades = [newTrade, ...trades];
    setTrades(updatedTrades);
    localStorage.setItem("tm_trades", JSON.stringify(updatedTrades));

    const wins = updatedTrades.filter(t => t.type === "WIN").length;
    setWinRate(Math.round((wins / updatedTrades.length) * 100));

    setIsAnalyzing(true);
    setAiAdvice("");

    setTimeout(() => {
      const noteLower = note.toLowerCase();
      if (lang === "AM") {
        if (noteLower.includes("fomo") || noteLower.includes("ቸኮልኩ")) {
          setAiAdvice("🤖 AI Therapist: FOMO ታይቷል። ያስታውሱ፣ ገበያው ነገም አለ! የሳይኮሎጂ ጤንነትዎ ቀንሷል።");
          const score = Math.max(30, psychScore - 15); setPsychScore(score); localStorage.setItem("tm_psych_score", String(score));
        } else {
          setAiAdvice("🤖 AI Therapist: በጣም ድንቅ ነው! ዲሲፕሊንዎን ጠብቀው በመቀጠልዎ ይኩሩ።");
        }
      } else {
        if (noteLower.includes("fomo") || noteLower.includes("rushed")) {
          setAiAdvice("🤖 AI Therapist: FOMO detected. Your psychology score has decreased. Protect your capital and wait for your specific setup.");
          const score = Math.max(30, psychScore - 15); setPsychScore(score); localStorage.setItem("tm_psych_score", String(score));
        } else {
          setAiAdvice("🤖 AI Therapist: Excellent psychological discipline! Consistency is built on executing your system rules.");
        }
      }
      setIsAnalyzing(false);
    }, 1200);

    setPair("");
    setAmount("");
    setRiskReward("");
    setNote("");
  };

  const dashboardText = {
    EN: {
      title: "TradeMind AI Dashboard",
      subtitle: `Welcome back, ${userName}! Real-time trading psychology metrics.`,
      liveAccount: "Live Account Balance",
      card1Title: "Psychology Score",
      card1Desc: "Emotion-free index",
      card2Title: "Strategy Discipline",
      card2Desc: "Rule execution accuracy",
      card3Title: "Account Health",
      card3Desc: "Current Win Rate",
      formTitle: "Journal New Trade",
      labelPair: "Trading Pair",
      labelResult: "Result",
      labelAmount: "Profit / Loss Amount ($)",
      labelRR: "Risk:Reward",
      labelNote: "Psychology Note",
      notePlaceholder: "How did you feel? (e.g., Stayed calm, felt FOMO...)",
      btnSubmit: "Log Trade",
      tableTitle: "Recent Journal Log",
      therapistTitle: "AI Trading Therapist Instant Insight",
      therapistIdle: "Log a trade with your thoughts, and the AI Therapist will analyze your mindset here instantly...",
      chatPlaceholder: "Message your AI best friend...",
      chatClose: "Close Chat"
    },
    AM: {
      title: "TradeMind AI ዳሽቦርድ",
      subtitle: `እንኳን ደህና መጡ ${userName}! በሪል-ታይም የተበጀ የሳይኮሎጂ ረዳት።`,
      liveAccount: "የቀጥታ አካውንት መጠን",
      card1Title: "የስነ-ልቦና ጤንነት ደረጃ",
      card1Desc: "ከስሜታዊነት ነፃ የመሆን ሁኔታ",
      card2Title: "የስትራቴጂ ዲሲፕሊን",
      card2Desc: "ህግጋትን የመከተል ምጣኔ",
      card3Title: "የአካውንት ደህንነት",
      card3Desc: "አጠቃላይ የማሸነፍ ምጣኔ (Win Rate)",
      formTitle: "አዲስ ትሬድ ጆርናል አድርግ",
      labelPair: "የንግድ ጥንድ (Pair)",
      labelResult: "ውጤት",
      labelAmount: "የትርፍ / የኪሳራ መጠን ($)",
      labelRR: "ሪስክ ሪዋርድ (Risk:Reward)",
      labelNote: "የሳይኮሎጂ ማስታወሻ",
      notePlaceholder: "ትሬዱን ሲገቡ ምን ተሰማዎት? (ምሳሌ፦ FOMO ተሰማኝ Blunt...)",
      btnSubmit: "ትሬዱን መዝግብ",
      tableTitle: "የቅርብ ጊዜ የንግድ ታሪክ",
      therapistTitle: "የ AI ትሬዲንግ ቴራፒስት ፈጣን አስተያየት",
      therapistIdle: "ትሬድ ሲመዘግቡ የተሰማዎትን ማስታወሻ ይጻፉ፤ የ AI አማካሪው እዚህ ላይ ፈጣን ምክር ይሰጥዎታል...",
      chatPlaceholder: "የልብ ጓደኛዎን AI እዚህ ያዋዩት...",
      chatClose: "ዝጋ"
    }
  };

  const getStrokeOffset = (percentage: number) => {
    const circumference = 213.6;
    return circumference - (percentage / 100) * circumference;
  };

  return (
    <main className="min-h-screen bg-black text-gray-100 font-sans p-6 bg-gradient-to-b from-black via-[#0d070f] to-[#050914] relative pb-24">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8 border-b border-gray-800/60 pb-5">
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-yellow-500">
              {dashboardText[lang].title}
            </h1>
            <p className="text-xs text-gray-400 mt-1">{dashboardText[lang].subtitle}</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setLang(lang === "EN" ? "AM" : "EN")}
              className="px-4 py-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 text-amber-400 hover:bg-amber-500/20 transition text-sm font-semibold"
            >
              🌐 {lang === "EN" ? "አማርኛ" : "English"}
            </button>
            <div className="text-sm bg-gray-900 border border-gray-800 px-4 py-2 rounded-xl text-white font-bold">
              {dashboardText[lang].liveAccount}: <span className="text-emerald-400">${balance.toLocaleString()}</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl flex items-center justify-between backdrop-blur-md">
            <div>
              <h3 className="text-gray-300 text-sm font-medium">{dashboardText[lang].card1Title}</h3>
              <p className="text-[11px] text-amber-500 mt-0.5">{dashboardText[lang].card1Desc}</p>
            </div>
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="#1f2937" strokeWidth="6" fill="transparent" />
                <circle cx="40" cy="40" r="34" stroke="#f59e0b" strokeWidth="6" fill="transparent" strokeDasharray="213.6" strokeDashoffset={getStrokeOffset(psychScore)} strokeLinecap="round" className="transition-all duration-500" />
              </svg>
              <span className="absolute text-sm font-bold text-amber-400">{psychScore}%</span>
            </div>
          </div>

          <div className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl flex items-center justify-between backdrop-blur-md">
            <div>
              <h3 className="text-gray-300 text-sm font-medium">{dashboardText[lang].card2Title}</h3>
              <p className="text-[11px] text-blue-500 mt-0.5">{dashboardText[lang].card2Desc}</p>
            </div>
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="#1f2937" strokeWidth="6" fill="transparent" />
                <circle cx="40" cy="40" r="34" stroke="#3b82f6" strokeWidth="6" fill="transparent" strokeDasharray="213.6" strokeDashoffset={getStrokeOffset(stratScore)} strokeLinecap="round" className="transition-all duration-500" />
              </svg>
              <span className="absolute text-sm font-bold text-blue-400">{stratScore}%</span>
            </div>
          </div>

          <div className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl flex items-center justify-between backdrop-blur-md">
            <div>
              <h3 className="text-gray-300 text-sm font-medium">{dashboardText[lang].card3Title}</h3>
              <p className="text-[11px] text-emerald-500 mt-0.5">{dashboardText[lang].card3Desc}</p>
            </div>
            <div className="relative w-20 h-20 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="40" cy="40" r="34" stroke="#1f2937" strokeWidth="6" fill="transparent" />
                <circle cx="40" cy="40" r="34" stroke="#10b981" strokeWidth="6" fill="transparent" strokeDasharray="213.6" strokeDashoffset={getStrokeOffset(winRate)} strokeLinecap="round" className="transition-all duration-500" />
              </svg>
              <span className="absolute text-sm font-bold text-emerald-400">{winRate}%</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#180e22] to-[#091026] border border-amber-500/20 p-5 rounded-2xl mb-8 shadow-xl">
          <h2 className="text-sm font-bold mb-2.5 text-amber-400 flex items-center gap-2">
            ⚡ {dashboardText[lang].therapistTitle}
          </h2>
          <div className="p-3.5 rounded-xl bg-black/40 border border-gray-800 min-h-[50px] flex items-center text-xs text-gray-300">
            {isAnalyzing ? (
              <span className="animate-pulse text-amber-400">⏳ AI Therapist is analyzing...</span>
            ) : aiAdvice ? (
              <p className="text-amber-300 font-medium leading-relaxed">{aiAdvice}</p>
            ) : (
              <p className="text-gray-500 italic">{dashboardText[lang].therapistIdle}</p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-gray-900/40 border border-gray-800 p-6 rounded-2xl h-fit">
            <h2 className="text-base font-bold mb-4 text-white">{dashboardText[lang].formTitle}</h2>
            <form onSubmit={handleAddTrade} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">{dashboardText[lang].labelPair}</label>
                <input type="text" value={pair} onChange={(e) => setPair(e.target.value)} placeholder="e.g. EUR/USD" className="w-full bg-black/60 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500" required />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">{dashboardText[lang].labelResult}</label>
                <div className="grid grid-cols-2 gap-2">
                  <button type="button" onClick={() => setType("WIN")} className={`p-2 rounded-lg text-xs font-bold transition ${type === "WIN" ? "bg-emerald-500 text-black" : "bg-gray-800 text-gray-400"}`}>WIN ✅</button>
                  <button type="button" onClick={() => setType("LOSS")} className={`p-2 rounded-lg text-xs font-bold transition ${type === "LOSS" ? "bg-rose-500 text-white" : "bg-gray-800 text-gray-400"}`}>LOSS ❌</button>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">{dashboardText[lang].labelAmount}</label>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 150" className="w-full bg-black/60 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500" required />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">{dashboardText[lang].labelRR}</label>
                <input type="text" value={riskReward} onChange={(e) => setRiskReward(e.target.value)} placeholder="e.g. 1:2" className="w-full bg-black/60 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500" />
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">{dashboardText[lang].labelNote}</label>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={dashboardText[lang].notePlaceholder} rows={3} className="w-full bg-black/60 border border-gray-800 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-amber-500 resize-none"></textarea>
              </div>
              <button type="submit" className="w-full bg-gradient-to-r from-amber-500 to-yellow-600 text-black py-2.5 rounded-lg text-xs font-bold shadow-lg">
                {dashboardText[lang].btnSubmit}
              </button>
            </form>
          </div>

          <div className="lg:col-span-2 bg-gray-900/20 border border-gray-800 p-6 rounded-2xl">
            <h2 className="text-base font-bold mb-4 text-white">{dashboardText[lang].tableTitle}</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-gray-400">
                <thead className="bg-gray-900/80 text-gray-300 text-[11px] uppercase font-semibold">
                  <tr>
                    <th className="p-3">Pair</th>
                    <th className="p-3">Result</th>
                    <th className="p-3">Profit/Loss ($)</th>
                    <th className="p-3">R:R</th>
                    <th className="p-3">Psychology / Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800/60">
                  {trades.map((trade) => (
                    <tr key={trade.id} className="hover:bg-gray-900/40 transition">
                      <td className="p-3 font-semibold text-white">{trade.pair}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${trade.type === "WIN" ? "bg-emerald-500/10 text-emerald-400" : "bg-rose-500/10 text-rose-400"}`}>
                          {trade.type}
                        </span>
                      </td>
                      <td className={`p-3 font-bold ${trade.type === "WIN" ? "text-emerald-400" : "text-rose-400"}`}>
                        {trade.type === "WIN" ? "+" : "-"}${trade.amount}
                      </td>
                      <td className="p-3">{trade.riskReward || "-"}</td>
                      <td className="p-3 text-[11px] text-gray-400 max-w-xs truncate">{trade.psychologyNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
          {isChatOpen && (
            <div className="bg-gradient-to-b from-[#160d1e] to-[#070d1d] border border-amber-500/30 rounded-2xl shadow-2xl w-80 md:w-96 h-[400px] mb-4 overflow-hidden flex flex-col">
              <div className="p-3 bg-gray-900 border-b border-gray-800 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-xs font-bold text-amber-400">AI Best Friend</span>
                </div>
                <button onClick={() => setIsChatOpen(false)} className="text-[10px] bg-gray-800 text-gray-400 px-2 py-1 rounded hover:bg-gray-700">
                  {dashboardText[lang].chatClose}
                </button>
              </div>

              <div className="flex-1 p-3 overflow-y-auto space-y-3 bg-black/20">
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === "USER" ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[85%] rounded-xl p-2.5 text-xs leading-relaxed ${msg.sender === "USER" ? "bg-amber-500 text-black font-semibold rounded-br-none" : "bg-gray-900 border border-gray-800 text-gray-100 rounded-bl-none"}`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="text-[10px] text-amber-500 italic animate-pulse px-1">
                    {lang === "AM" ? "✍️ ጓደኛህ እየጻፈ ነው..." : "✍️ Your friend is typing..."}
                  </div>
                )}
              </div>

              <form onSubmit={handleSendMessage} className="p-2 bg-gray-900 border-t border-gray-800 flex gap-1.5">
                <input type="text" value={inputMessage} onChange={(e) => setInputMessage(e.target.value)} placeholder={dashboardText[lang].chatPlaceholder} className="flex-1 bg-black border border-gray-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500" required />
                <button type="submit" className="bg-amber-500 text-black font-bold px-3 rounded-xl text-xs">
                  Send
                </button>
              </form>
            </div>
          )}

          <button 
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-14 h-14 bg-gradient-to-tr from-amber-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl text-black hover:scale-105 transition transform active:scale-95 text-2xl"
          >
            {isChatOpen ? "✖" : "💬"}
          </button>
        </div>
      </div>
    </main>
  );
}

// 📦 እዚህ ጋር ነው በ Suspense የጠቀለልነው!
export default function Dashboard() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black text-amber-400 flex items-center justify-center text-sm">Loading Dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}