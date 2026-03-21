"use client";
import { useState } from "react";
import { Heart, ShieldCheck, Zap, CalendarDays } from "lucide-react";

export default function DonatePage() {
  const [amount, setAmount] = useState<number>(0);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"once" | "monthly" | "weekly">("once");
  const amounts = [25, 50, 100, 250, 500, 1000];
  const displayAmount = customAmount ? `XAF ${customAmount}` : amount > 0 ? `XAF ${amount}` : "";

  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-24 md:py-36 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20 bg-[url('/images/africa-campaign-health.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/95" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl space-y-8">
          <div className="w-20 h-20 bg-teal-600 rounded-2xl flex items-center justify-center shadow-2xl mx-auto rotate-12 transition-transform hover:rotate-0">
            <Heart className="w-10 h-10 text-white fill-white" />
          </div>
          <div className="space-y-4">
            <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tighter">Your Gift Can <span className="text-teal-600">Save Lives</span></h1>
            <p className="text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">Join our community of supporters and make a profound impact on underserved families worldwide.</p>
          </div>
        </div>
      </section>

      {/* Donation Form */}
      <section className="py-24 md:py-32 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start max-w-6xl mx-auto">
            
            {/* Info Side */}
            <div className="lg:w-1/2 space-y-12">
              <div className="space-y-4">
                <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Why Donate?</span>
                <h2 className="font-heading text-4xl font-extrabold text-gray-900 leading-tight tracking-tighter">Small Actions, Big Results</h2>
                <p className="text-gray-500 text-lg font-medium leading-relaxed">
                  Every contribution, no matter the size, fuels our ability to provide medicine, food, and clean water to those who need it most.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: ShieldCheck, title: "100% Secure", desc: "Your data is protected by industry-leading encryption." },
                  { icon: Zap, title: "Immediate Impact", desc: "Funds are deployed to active campaigns within 48 hours." },
                  { icon: CalendarDays, title: "Local Registration", desc: "We are a registered non-profit organization operating in Cameroon." }
                ].map((item, i) => (
                    <div key={i} className="flex gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-white shadow-sm border border-gray-100 flex items-center justify-center shrink-0 group-hover:bg-teal-600 group-hover:text-white transition-all duration-300">
                      <item.icon className="w-7 h-7" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-heading font-extrabold text-xl text-gray-900">{item.title}</h4>
                      <p className="text-gray-400 font-medium text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form Side */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-14 border border-gray-100 overflow-hidden relative">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-teal-600 to-purple-600" />
                
                <div className="space-y-10">
                  {/* Frequency Toggle */}
                  <div className="flex justify-center">
                    <div className="inline-flex bg-gray-50 rounded-2xl p-1.5 w-full shadow-inner border border-gray-100">
                      {(["once", "monthly", "weekly"] as const).map((freq) => (
                              <button 
                                key={freq}
                                onClick={() => setFrequency(freq)} 
                                className={`flex-1 py-3 text-sm font-extrabold rounded-xl transition-all capitalize ${frequency === freq ? "bg-teal-600 text-white shadow-lg" : "text-gray-400 hover:text-gray-800"}`}
                              >
                                {freq}
                              </button>
                            ))}
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div className="space-y-6">
                    <h3 className="font-heading font-extrabold text-xl text-gray-900 border-l-4 border-purple-600 pl-4">Choose Amount</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                      {amounts.map((amt) => (
                        <button 
                          key={amt} 
                          onClick={() => { setAmount(amt); setCustomAmount(""); }} 
                          className={`py-5 rounded-2xl border-2 font-extrabold text-xl transition-all ${amount === amt && !customAmount ? "border-teal-600 bg-teal-50 text-teal-600 shadow-xl" : "border-gray-100 text-gray-400 hover:border-teal-100 hover:text-gray-700"}`}
                        >
                          XAF {amt}
                        </button>
                      ))}
                    </div>
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none">
                        <span className="text-gray-400 font-extrabold text-xl transition-colors group-focus-within:text-teal-600">XAF</span>
                      </div>
                      <input 
                        type="number" 
                        placeholder="Other amount..." 
                        value={customAmount} 
                        onChange={(e) => { setCustomAmount(e.target.value); setAmount(0); }} 
                        className="w-full pl-12 pr-6 py-5 rounded-2xl border-2 border-gray-100 focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 outline-none transition-all font-extrabold text-lg text-gray-900 placeholder:text-gray-300" 
                      />
                    </div>
                  </div>

                  {/* Submit */}
                  <div className="space-y-6">
                    <button className="group w-full bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-6 rounded-2xl text-xl transition-all shadow-xl hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3">
                      <Heart className="w-6 h-6 fill-white group-hover:scale-125 transition-transform" /> 
                      Donate {displayAmount} {frequency !== "once" && frequency}
                    </button>
                    <p className="text-[11px] text-center text-gray-400 leading-relaxed max-w-xs mx-auto">
                      By proceeding, you agree to our <a href="#" className="underline hover:text-teal-600">Terms of Service</a> and <a href="#" className="underline hover:text-teal-600">Privacy Policy</a>.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
