"use client";

import Link from "next/link";
import { Heart, ChevronRight, ArrowRight, Check } from "lucide-react";
import { campaigns, stats } from "@/lib/data";

export default function CampaignsPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-24 md:py-36 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('/images/africa-campaign-education.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl space-y-6">
          <span className="text-teal-600 font-extrabold text-[12px] uppercase tracking-[0.4em] block">Our Mission</span>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tighter">Explore Our Campaigns</h1>
          <p className="text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">Discover the various ways we work to help those in need and join a cause that resonates with you.</p>
        </div>
      </section>

      {/* Filter / Tabs (Placeholder for visual fidelity) */}
      <section className="bg-gray-50 py-10 border-b border-gray-100">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {["All Campaigns", "Education", "Healthcare", "Nutrition", "Water Relief", "Environment"].map((filter, i) => (
              <button key={i} className={`px-6 py-2.5 rounded-lg text-sm font-extrabold transition-all ${i === 0 ? "bg-teal-600 text-white shadow-lg" : "bg-white text-gray-500 hover:text-purple-600 border border-gray-100"}`}>
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Campaigns Grid */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {campaigns.map((c, i) => {
              const pct = Math.round((c.raised / c.goal) * 100);
              return (
                <div key={i} className="group flex flex-col h-full bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100/50">
                  <div className="relative h-64 overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-cover bg-center img-bw group-hover:filter-none transition-all duration-1000 transform group-hover:scale-110" style={{ backgroundImage: `url('${c.image}')` }} />
                    <span className="absolute top-5 left-5 bg-teal-600 text-white text-[10px] font-extrabold px-3.5 py-2 rounded-lg uppercase tracking-[0.2em] shadow-xl">
                      {c.category}
                    </span>
                  </div>
                  <div className="p-8 flex flex-col flex-grow space-y-6">
                    <h3 className="font-heading font-extrabold text-xl text-gray-900 leading-tight group-hover:text-purple-600 transition-colors">
                      {c.title}
                    </h3>
                    <p className="text-gray-500 text-[15px] font-medium leading-relaxed flex-grow">
                      {c.description}
                    </p>
                    <div className="space-y-3 pb-2">
                      <div className="w-full bg-gray-100 rounded-full h-3 overflow-hidden">
                        <div className="bg-teal-600 h-full rounded-full transition-all duration-[1.5s]" style={{ width: `${pct}%` }} />
                      </div>
                      <div className="flex justify-between items-center text-[13px] font-extrabold">
                        <div className="flex flex-col">
                          <span className="text-gray-400 uppercase tracking-widest text-[9px] mb-0.5">Raised</span>
                          <span className="text-gray-900">XAF {c.raised.toLocaleString()}</span>
                        </div>
                        <div className="text-teal-600 bg-teal-50 px-3 py-1 rounded-md">{pct}%</div>
                        <div className="flex flex-col items-end">
                          <span className="text-gray-400 uppercase tracking-widest text-[9px] mb-0.5">Goal</span>
                          <span className="text-gray-900">XAF {c.goal.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-4 pt-4">
                      <Link href="/donate" className="flex-1 text-center bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 rounded-lg text-sm transition-all shadow-md active:scale-95 group/btn">
                        <Heart className="w-4 h-4 fill-white inline-block mr-2 group-hover/btn:scale-125 transition-transform" />
                        Donate
                      </Link>
                      <Link href={`/campaigns/${c.slug}`} className="flex-1 text-center border-2 border-gray-100 text-gray-700 font-extrabold py-4 rounded-lg text-sm hover:border-purple-400 hover:text-purple-600 transition-all active:scale-95">
                        Details
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Statistics (Visual Refinement) */}
      <section className="bg-purple-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="lg:max-w-xl text-center md:text-left space-y-4">
            <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white tracking-tight">Our Achievements in Numbers</h2>
            <p className="text-purple-100 font-medium">Working locally in Cameroon to support communities with education, water, and health programs.</p>
          </div>
          <div className="flex flex-wrap justify-center md:justify-end gap-12 font-heading">
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-extrabold text-white">{stats.supporters}</span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-purple-200">Supporters</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-extrabold text-white">{stats.volunteers}</span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-purple-200">Volunteers</span>
            </div>
            <div className="text-center">
              <span className="block text-4xl md:text-5xl font-extrabold text-white">{stats.projectsDone}</span>
              <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-purple-200">Done Projects</span>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Note */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center space-y-12">
          <div className="inline-flex items-center gap-3 bg-teal-50 px-6 py-3 rounded-2xl border border-teal-100">
            <Check className="w-5 h-5 text-teal-500" />
            <span className="text-teal-700 font-extrabold text-sm uppercase tracking-widest">100% Transparency Guarantee</span>
          </div>
          <p className="text-gray-500 text-xl font-medium leading-relaxed italic">
            &ldquo;We publish quarterly audit reports to ensure every single contribution is accounted for and directed towards its intended impact. Your trust is our greatest asset.&rdquo;
          </p>
          <div className="flex justify-center gap-4">
            <Link href="/contact" className="bg-gray-900 text-white font-extrabold px-10 py-5 rounded-lg hover:bg-purple-600 transition-all shadow-xl active:scale-95">
              Contact for Audit Report
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
