"use client";

import Link from "next/link";
import { Check, Heart, Users, Target, Globe, ChevronRight, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-24 md:py-36 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('/images/africa-hero-scholarship.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/90" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-4xl space-y-6">
          <span className="text-teal-600 font-extrabold text-[12px] uppercase tracking-[0.4em] block">Who We Are</span>
          <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tighter">About Our Organization</h1>
          <p className="text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">Learn about our mission, our values, and the dedicated team working to change lives every day.</p>
        </div>
      </section>

      {/* Story */}
      <section id="history" className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 w-full relative group">
              <div className="rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] relative">
                <div className="absolute inset-0 bg-[url('/images/boss.jpeg')] bg-cover bg-center img-bw group-hover:filter-none transition-all duration-1000 group-hover:scale-105" />
              </div>
              <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-teal-600 rounded-3xl flex items-center justify-center shadow-2xl rotate-12 transition-transform group-hover:rotate-0">
                <Heart className="w-10 h-10 text-white fill-white" />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Our Story</span>
                <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 leading-[1.1] tracking-tighter">Founded With a Simple Mission: <span className="text-teal-600">Help People</span></h2>
                <p className="text-gray-500 text-lg font-medium leading-relaxed">
                  Founded in January 2026, E-NAKO Outreach is a newly established community-focused organization with a powerful mission to create sustainable impact in Cameroon and beyond. Though young, our organization is driven by experienced leaders and passionate volunteers dedicated to making immediate and lasting change in the lives of underserved communities.
                </p>
                <p className="text-gray-500 text-base leading-relaxed">
                  We believe that every person deserves the opportunity to reach their full potential. Our approach combines immediate humanitarian relief with long-term systemic change, ensuring that our impact is both profound and permanent.
                </p>
              </div>
              <Link href="/campaigns" className="inline-flex items-center gap-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-5 px-10 rounded-lg transition-all shadow-xl hover:-translate-y-1 active:scale-95 group">
                See Our Impact <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section id="mission" className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-600 to-purple-600" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 hover:shadow-xl transition-all duration-500">
              <div className="w-20 h-20 bg-teal-50 rounded-2xl flex items-center justify-center border border-teal-100"><Target className="w-10 h-10 text-teal-500" /></div>
              <h3 className="font-heading text-3xl font-extrabold text-gray-900 tracking-tight">Our Mission</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-medium">
                To eliminate poverty and inequality by providing access to quality education, healthcare, and sustainable economic opportunities for underserved communities worldwide.
              </p>
            </div>
            <div className="bg-white p-12 rounded-[3rem] shadow-sm border border-gray-100 space-y-6 hover:shadow-xl transition-all duration-500">
              <div className="w-20 h-20 bg-purple-50 rounded-2xl flex items-center justify-center border border-purple-100"><Globe className="w-10 h-10 text-purple-600" /></div>
              <h3 className="font-heading text-3xl font-extrabold text-gray-900 tracking-tight">Our Vision</h3>
              <p className="text-gray-500 text-lg leading-relaxed font-medium">
                A world where every individual, regardless of their background or location, has the tools and support needed to thrive and contribute to a better society.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-20">
            <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Our Values</span>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tighter">What Drives Us Forward</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              { icon: Heart, title: "Compassion", desc: "We lead with empathy and care for all communities.", color: "teal" },
              { icon: Users, title: "Community", desc: "We build lasting relationships with the people we serve.", color: "purple" },
              { icon: Target, title: "Transparency", desc: "100% accountability in how we allocate every dollar.", color: "teal" },
              { icon: Globe, title: "Scale", desc: "We strive for exponential impact across the globe.", color: "purple" },
            ].map((val, i) => (
              <div key={i} className="group bg-gray-50 rounded-[2rem] p-10 text-center hover:bg-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-transparent hover:border-gray-100">
                <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center mb-6 transition-transform group-hover:rotate-12 ${val.color === "teal" ? "bg-teal-50 text-teal-500 shadow-[0_0_20px_rgba(45,212,191,0.2)]" : "bg-purple-50 text-purple-600 shadow-[0_0_20px_rgba(124,58,237,0.2)]"}`}>
                  <val.icon className="w-8 h-8" />
                </div>
                <h3 className="font-heading font-extrabold text-xl text-gray-900 mb-4 tracking-tight">{val.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed font-medium">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="team" className="py-24 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center space-y-4 mb-20">
            <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Meet Our Team</span>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tighter">Leadership Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {[
              { name: "Sarah Jenkins", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=800&q=80" },
              { name: "David Chen", role: "Head of Operations", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&q=80" },
              { name: "Elena Rodriguez", role: "Program Director", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&q=80" },
            ].map((person, i) => (
              <div key={i} className="text-center group">
                <div className="relative w-64 h-64 mx-auto mb-8">
                  <div className="absolute inset-0 bg-teal-600 rounded-full translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
                  <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <div className="absolute inset-0 bg-cover bg-center img-bw group-hover:filter-none transition-all duration-700" style={{ backgroundImage: `url('${person.img}')` }} />
                  </div>
                </div>
                <h3 className="font-heading font-extrabold text-2xl text-gray-900">{person.name}</h3>
                <p className="text-purple-600 font-extrabold text-xs uppercase tracking-[0.2em] mt-2">{person.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-teal-600 py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl" />
        <div className="container mx-auto px-4 md:px-6 text-center text-white space-y-8 relative z-10">
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tighter">Ready to Make a Difference?</h2>
          <p className="text-teal-50 max-w-2xl mx-auto text-lg md:text-xl font-medium opacity-90">
            Your support allows us to continue our vital work and reach even more people in need.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
            <Link href="/donate" className="bg-white text-teal-500 hover:bg-purple-600 hover:text-white font-extrabold py-5 px-12 rounded-lg shadow-2xl transition-all hover:-translate-y-1 active:scale-95 text-lg">
              Donate Now
            </Link>
            <Link href="/contact" className="text-white font-extrabold border-b-2 border-white/40 hover:border-white transition-all py-2 text-lg">
              Join as Volunteer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
