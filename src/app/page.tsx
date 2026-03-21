"use client";

import Link from "next/link";
import { 
  Heart, Check, ArrowRight, Plus, Minus, ChevronRight, 
  Users, HandHeart, Globe, DollarSign, Quote 
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { campaigns as campaignsData, newsArticles, stats, contactInfo } from "@/lib/data";

// --- Components ---

function CampaignCard({ image, category, title, description, raised, goal, slug }: { image: string; category: string; title: string; description: string; raised: number; goal: number; slug: string }) {
  const pct = Math.round((raised / goal) * 100);
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center img-bw group-hover:filter-none transition-all duration-700 transform group-hover:scale-110" style={{ backgroundImage: `url('${image}')` }} />
        <div className="absolute top-4 left-4 bg-teal-600 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-widest shadow-lg">
          {category}
        </div>
      </div>
      <div className="p-8 space-y-5">
        <h3 className="font-heading font-extrabold text-xl text-gray-900 leading-tight group-hover:text-purple-600 transition-colors">{title}</h3>
        <p className="text-[14px] text-gray-500 leading-relaxed font-medium">{description}</p>
        <div className="space-y-3 pt-2">
          <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
            <div className="bg-teal-600 h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%` }} />
          </div>
          <div className="flex justify-between text-[13px] font-bold">
            <span className="text-gray-400 capitalize">Raised: <span className="text-gray-900">XAF {raised.toLocaleString()}</span></span>
            <span className="text-gray-400 capitalize">Goal: <span className="text-gray-900">XAF {goal.toLocaleString()}</span></span>
          </div>
        </div>
        <div className="flex gap-4 pt-4">
          <Link href="/donate" className="flex-1 text-center bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-3.5 rounded-lg text-sm transition-all shadow-md hover:shadow-lg active:scale-95">
            Donate now
          </Link>
          <Link href={`/campaigns/${slug}`} className="flex-1 text-center border-2 border-gray-100 text-gray-700 font-extrabold py-3.5 rounded-lg text-sm hover:border-purple-400 hover:text-purple-600 transition-all active:scale-95">
            See detail
          </Link>
        </div>
      </div>
    </div>
  );
}

function ArticleCard({ image, tag, title, date, slug }: { image: string; tag: string; title: string; date: string; slug: string }) {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-gray-100">
      <Link href={`/news/${slug}`} target="_blank" rel="noopener noreferrer" className="relative h-56 overflow-hidden block">
        <div className="absolute inset-0 bg-cover bg-center img-bw group-hover:filter-none transition-all duration-700 transform group-hover:scale-110" style={{ backgroundImage: `url('${image}')` }} />
        <span className="absolute top-4 left-4 bg-teal-600 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-md uppercase tracking-widest shadow-lg">{tag}</span>
      </Link>
      <div className="p-7 space-y-4">
        <h4 className="text-xs font-extrabold text-purple-600 uppercase tracking-widest">{date}</h4>
        <Link href={`/news/${slug}`} target="_blank" rel="noopener noreferrer" className="block">
          <h3 className="font-heading font-extrabold text-lg text-gray-900 group-hover:text-teal-500 transition-colors leading-tight cursor-pointer">
            {title}
          </h3>
        </Link>
        <Link href={`/news/${slug}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-extrabold text-gray-900 hover:text-purple-600 transition-all group/link">
          Read More <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}

function FaqItem({ question, answer, isOpen, onToggle }: { question: string; answer: string; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`rounded-xl transition-all duration-500 border overflow-hidden ${isOpen ? "bg-teal-600 border-teal-600 text-white shadow-xl translate-x-2" : "bg-white border-gray-100 text-gray-900 hover:border-gray-200"}`}>
      <button onClick={onToggle} className="flex items-center justify-between w-full p-6 text-left font-extrabold text-base cursor-pointer">
        <span>{question}</span>
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${isOpen ? "bg-white text-teal-600" : "bg-teal-50 text-teal-600"}`}>
          {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </div>
      </button>
      <div className={`transition-all duration-500 ease-in-out ${isOpen ? "max-h-60 opacity-100 px-6 pb-6" : "max-h-0 opacity-0 px-6 overflow-hidden"}`}>
        <p className="text-sm font-medium leading-relaxed opacity-95 border-t border-white/20 pt-4">{answer}</p>
      </div>
    </div>
  );
}

// --- Main Page ---

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);
  const [heroIndex, setHeroIndex] = useState(0);
  const [testiIndex, setTestiIndex] = useState(0);

  const heroSlides = [
    {
      image: "/images/africa-hero-scholarship.jpg",
      title: "We Offer Scholarship To Students In Need",
      desc: "Empowering the next generation with quality education and financial support they deserve."
    },
    {
      image: "/images/africa-hero-teachers.jpg",
      title: "Giving Rewards To Our Best Teachers",
      desc: "Recognizing the silent heroes who shape the future of our children with dedication."
    },
    {
      image: "/images/africa-hero-community.jpg",
      title: "Visiting Orphanages & Spreading Love",
      desc: "Bringing smiles and hope to children through regular visits and fundamental support."
    }
  ];

  const testimonials = [
    {
      image: "/images/review3.jpg",
      name: "Darlene Robertson",
      role: "Campaign Volunteer",
      quote: "Donaty has changed our community forever. Their educational programs gave my children a chance they never had before, and the impact is visible in every corner."
    },
    {
      image: "/images/testimonial-2-african.jpg",
      name: "Bessie Cooper",
      role: "Board Member",
      quote: "The transparency and dedication of this organization is unlike any other I've worked with. Every contribution truly reaches those who need it most."
    },
    {
      image: "/images/testimonial-3-african.jpg",
      name: "Cameron Williamson",
      role: "Donation Partner",
      quote: "I've been donating to Donaty for five years now. Seeing the progress of the school projects we started together is the most rewarding experience of my life."
    }
  ];

  const campaigns = campaignsData.slice(0, 3);
  const articles = newsArticles.slice(0, 3);

  const faqs = [
    { q: "How can I donate to a specific campaign?", a: "You can click on 'See Detail' on any campaign card and use the donation button there, or go to the Donate page and select the campaign from the dropdown." },
    { q: "Is my donation tax-deductible?", a: "Yes, E-NAKO Outreach is a registered organization. All donations are tax-deductible to the extent allowed by law." },
    { q: "Can I volunteer from my home country?", a: "Absolutely! We have many digital volunteering opportunities in marketing, translation, and coordination." },
    { q: "How do you ensure transparency?", a: "We publish quarterly financial reports and audit summaries on our website for public review." },
  ];

  // Auto-slide effect for Hero
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  // Auto-slide effect for Testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setTestiIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="flex flex-col w-full overflow-hidden bg-white">

      {/* HERO SLIDER */}
      <section className="relative h-[650px] md:h-[750px] lg:h-[850px] overflow-hidden">
        {heroSlides.map((slide, i) => (
          <div 
            key={i} 
            className={`absolute inset-0 transition-all duration-[1.5s] ease-in-out transform ${i === heroIndex ? "opacity-100 scale-105" : "opacity-0 scale-100"}`}
          >
            <div className="absolute inset-0 bg-black/50 z-10" />
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: `url('${slide.image}')` }} 
            />
            <div className="container mx-auto px-4 md:px-6 relative z-20 h-full flex flex-col justify-center">
              <div className="max-w-3xl space-y-8">
                <div className={`transition-all duration-1000 delay-300 transform ${i === heroIndex ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                  <span className="inline-block py-1.5 px-4 bg-teal-600 text-white font-extrabold text-[12px] uppercase tracking-[0.3em] rounded-md mb-6">
                    Join The Movement
                  </span>
                  <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] text-white tracking-tighter shadow-2xl">
                    {slide.title.split(" ").map((word, idx) => (
                      <span key={idx} className={word.toLowerCase() === "students" || word.toLowerCase() === "teachers" || word.toLowerCase() === "orphanages" ? "text-teal-600" : ""}>
                        {word}{" "}
                      </span>
                    ))}
                  </h1>
                </div>
                <p className={`text-gray-200 text-lg md:text-xl font-medium max-w-xl transition-all duration-1000 delay-500 transform ${i === heroIndex ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                  {slide.desc}
                </p>
                <div className={`flex flex-col sm:flex-row gap-5 transition-all duration-1000 delay-700 transform ${i === heroIndex ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                  <Link href="/donate" className="group inline-flex items-center justify-center gap-3 bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-5 px-10 rounded-lg transition-all shadow-xl hover:-translate-y-1 active:scale-95 text-lg">
                    <Heart className="w-5 h-5 fill-white group-hover:scale-125 transition-transform" /> 
                    Donate Now
                  </Link>
                  <Link href="/about" className="inline-flex items-center justify-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-extrabold py-5 px-10 rounded-lg border border-white/30 transition-all hover:-translate-y-1 active:scale-95 text-lg">
                    See Campaigns <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Slider Indicators */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex gap-4">
          {heroSlides.map((_, i) => (
            <button 
              key={i} 
              onClick={() => setHeroIndex(i)}
              className={`h-2 transition-all duration-500 rounded-full ${i === heroIndex ? "w-10 bg-teal-600" : "w-2 bg-white/40 hover:bg-white"}`}
            />
          ))}
        </div>
      </section>

      {/* CAMEROON PRESENCE */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 w-full">
              <h3 className="font-heading text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Our Work in Cameroon</h3>
              <p className="text-gray-600 text-lg font-medium leading-relaxed mb-6">
                We focus on strengthening communities across Cameroon — improving access to clean water, building and supporting schools, offering scholarships to talented students, and recognising outstanding teachers. We partner with local leaders to create sustainable, community-led solutions.
              </p>
              <ul className="space-y-3">
                <li className="font-bold">- Clean water & sanitation projects</li>
                <li className="font-bold">- School construction & learning materials</li>
                <li className="font-bold">- Scholarships and youth development</li>
                <li className="font-bold">- Teacher rewards & training</li>
              </ul>
            </div>
            <div className="lg:w-1/2 w-full flex justify-center">
              <div className="w-full max-w-md bg-gray-50 rounded-2xl p-6 shadow-lg">
                <img src="/images/cameroon-map.png" alt="Cameroon map" className="w-full h-auto" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-24 md:py-32 relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-purple-50/50 -z-10 rounded-l-[100px]" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            <div className="lg:w-1/2 w-full relative group">
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl aspect-[4/5]">
                <div className="absolute inset-0 bg-[url('/images/We%27re%20Non-Profit%20Charity%20%26%20NGO%20Organization.jpg')] bg-cover bg-center img-bw group-hover:filter-none transition-all duration-1000 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              {/* Overlay Image replacing the teal heart as requested */}
              <div className="absolute -bottom-10 -right-10 w-64 h-64 rounded-3xl border-[12px] border-white overflow-hidden shadow-2xl hidden md:block group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-500">
                <div className="absolute inset-0 bg-[url('/images/sub%20image.jpg')] bg-cover bg-center" />
                <div className="absolute inset-0 bg-purple-600/10" />
              </div>
            </div>
            <div className="lg:w-1/2 space-y-8">
              <div className="space-y-4">
                <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Who we are</span>
                <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 leading-[1.1] tracking-tighter">
                  We&apos;re Non-Profit Charity &amp; <span className="text-teal-600">NGO Organization</span>
                </h2>
                <p className="text-gray-500 text-lg font-medium leading-relaxed">
                  Help underserved communities and vulnerable people in need so they can build a life with purpose and dignity. We provide fundamental needs and support.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Empowerment for all", "Medical & Food Support", 
                  "Quality Education", "Emergency Relief"
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group/item">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 group-hover/item:bg-teal-600 group-hover/item:rotate-12 transition-all duration-300 shadow-sm border border-teal-100">
                      <Check className="w-5 h-5 text-teal-600 group-hover/item:text-white" />
                    </div>
                    <span className="text-base font-bold text-gray-800">{item}</span>
                  </div>
                ))}
              </div>
              <Link href="/about" className="inline-flex items-center gap-3 bg-purple-600 hover:bg-purple-700 text-white font-extrabold py-5 px-10 rounded-lg transition-all shadow-xl hover:-translate-y-1 active:scale-95 group">
                Discover More <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* OUR CAMPAIGN */}
      <section className="py-24 md:py-32 bg-gray-50/50 relative">
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4 text-center md:text-left">
              <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Our Campaign</span>
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tighter">Giving Help To Those Who Need</h2>
            </div>
            <Link href="/campaigns" className="inline-flex items-center gap-2 text-purple-600 font-extrabold text-base hover:text-purple-700 transition-all group mx-auto md:mx-0">
              Explore All <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {campaigns.map((c, i) => <CampaignCard key={i} {...c} />)}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SLIDER */}
      <section className="py-24 md:py-32 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-64 h-64 bg-teal-600/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center text-center space-y-4 mb-16">
            <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em]">Testimonials</span>
            <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tighter max-w-2xl">
              What People Say About <span className="text-teal-600">Our Organization</span>
            </h2>
          </div>
          
          <div className="relative max-w-5xl mx-auto px-4">
            <div className="overflow-hidden">
              <div 
                className="flex transition-all duration-700 ease-in-out" 
                style={{ transform: `translateX(-${testiIndex * 100}%)` }}
              >
                {testimonials.map((testi, i) => (
                  <div key={i} className="w-full shrink-0 px-4">
                    <div className="bg-gray-50 rounded-[2.5rem] p-10 md:p-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-20 shadow-sm border border-gray-100">
                      <div className="lg:w-1/3 relative">
                        <div className="w-48 h-48 md:w-64 md:h-64 rounded-[2rem] overflow-hidden shadow-2xl rotate-3 group">
                          <div className="absolute inset-0 bg-cover bg-center -rotate-3 transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url('${testi.image}')` }} />
                        </div>
                        <div className="absolute -top-6 -right-6 w-16 h-16 bg-teal-600 rounded-2xl flex items-center justify-center shadow-lg animate-bounce">
                          <Quote className="w-8 h-8 text-white fill-white" />
                        </div>
                      </div>
                      <div className="lg:w-2/3 space-y-8 text-center lg:text-left">
                        <p className="text-gray-600 text-xl md:text-2xl font-medium leading-relaxed italic">
                          &ldquo;{testi.quote}&rdquo;
                        </p>
                        <div className="pt-6 border-t border-gray-200 inline-block">
                          <h4 className="font-heading font-extrabold text-2xl text-gray-900">{testi.name}</h4>
                          <p className="text-teal-500 font-bold uppercase tracking-widest text-[11px] mt-1">{testi.role}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Dots */}
            <div className="flex justify-center gap-3 mt-12">
              {testimonials.map((_, i) => (
                <button 
                  key={i} 
                  onClick={() => setTestiIndex(i)}
                  className={`h-2.5 transition-all duration-500 rounded-full ${i === testiIndex ? "w-12 bg-purple-600" : "w-2.5 bg-gray-200 hover:bg-purple-200"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="py-24 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[#0f172a] transition-colors duration-500" />
        <div className="absolute inset-0 bg-[url('/images/africa-hero-community.jpg')] bg-cover bg-fixed bg-center opacity-30 mix-blend-overlay" />
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-900/40 to-teal-900/40" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-10">
            <span className="inline-block py-1.5 px-4 bg-teal-600 text-white font-extrabold text-[11px] uppercase tracking-[0.3em] rounded-md shadow-lg">
              Support All People
            </span>
            <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-[1.1] tracking-tighter">
              Solutions To Help People In Need And <span className="text-teal-600">Save The Planet</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
              <Link href="/donate" className="group inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-teal-600 hover:text-white font-extrabold py-5 px-12 rounded-lg transition-all shadow-2xl hover:-translate-y-1 active:scale-95 text-lg">
                <Heart className="w-5 h-5 fill-current" /> Donate Now
              </Link>
              <Link href="/campaigns" className="inline-flex items-center gap-3 text-white font-extrabold border-b-2 border-white/30 hover:border-teal-600 transition-all py-2 text-lg">
                View All Campaign <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* LATEST NEWS & ARTICLES */}
      <section className="py-24 md:py-32 bg-white relative">
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gray-50/50 -z-10" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div className="space-y-4 text-center md:text-left">
              <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Latest News</span>
              <h2 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tighter">Read Our Latest Articles</h2>
            </div>
            <Link href="/news" className="inline-flex items-center gap-2 text-purple-600 font-extrabold text-base hover:text-purple-700 transition-all group mx-auto md:mx-0">
              View All News <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {articles.map((a, i) => <ArticleCard key={i} {...a} />)}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-teal-600 py-20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 text-center text-white">
            {[
              { icon: Users, number: stats.supporters.toString(), label: "Supporters", suffix: "" },
              { icon: HandHeart, number: stats.volunteers.toString(), label: "Volunteers", suffix: "" },
              { icon: Globe, number: stats.projectsDone.toString(), label: "Projects Done", suffix: "" },
              { icon: DollarSign, number: (stats.fundsRaised / 1000).toFixed(0), label: "Funds Raised", suffix: "k XAF" },
            ].map((stat, i) => (
              <div key={i} className="relative group transition-transform duration-500 hover:scale-110">
                <div className="flex flex-col items-center gap-3">
                  <stat.icon className="w-10 h-10 mb-2 opacity-80" />
                  <span className="font-heading text-5xl md:text-6xl font-extrabold tracking-tighter drop-shadow-lg">
                    {stat.number}<span className="text-[#0A0F2C] opacity-60">{stat.suffix}</span>
                    </span>
                    <div className="w-12 h-1.5 bg-white/40 rounded-full mt-2 group-hover:w-20 group-hover:bg-purple-600 transition-all duration-500" />
                    <span className="text-sm font-extrabold uppercase tracking-widest opacity-90 mt-2">{stat.label}</span>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-1/3 space-y-6 text-center lg:text-left">
              <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Need Help?</span>
              <h2 className="font-heading text-4xl font-extrabold text-gray-900 tracking-tighter leading-tight">
                The Answers To Your Questions
              </h2>
              <p className="text-sm text-gray-500 font-medium">Can&apos;t find what you are looking for? Contact our support team today.</p>
              <Link href="/contact" className="inline-flex items-center gap-2 bg-gray-900 hover:bg-teal-600 text-white font-bold py-4 px-8 rounded-lg transition-all shadow-lg active:scale-95 text-sm">
                Get Support <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:w-2/3 space-y-4">
              {faqs.map((faq, i) => <FaqItem key={i} question={faq.q} answer={faq.a} isOpen={openFaq === i} onToggle={() => setOpenFaq(openFaq === i ? -1 : i)} />)}
            </div>
          </div>
        </div>
      </section>

      {/* NEWSLETTER REDESIGN */}
      <section className="pb-24 pt-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="bg-purple-600 rounded-[3rem] p-10 md:p-20 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-80 h-80 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 blur-2xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-600/20 rounded-full -translate-x-1/2 translate-y-1/2 blur-3xl" />
            <div className="relative z-10 flex flex-col items-center text-center space-y-8 max-w-3xl mx-auto">
              <div className="flex items-center gap-4 text-white/80 font-extrabold text-sm uppercase tracking-[0.4em]">
                <div className="h-[1px] w-8 bg-white/40" /> STAY CONNECTED <div className="h-[1px] w-8 bg-white/40" />
              </div>
              <h2 className="font-heading text-4xl md:text-6xl font-extrabold text-white tracking-tighter">
                Subscribe To Our <span className="text-teal-600">Newsletter</span>
              </h2>
              <p className="text-purple-50 text-base md:text-lg font-medium opacity-80">
                Receive the latest updates, news, and ways to get involved directly in your inbox. No spam, just heart.
              </p>
              <form className="w-full max-w-xl group">
                <div className="relative flex flex-col sm:flex-row gap-4 p-2 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 focus-within:bg-white/20 transition-all duration-300">
                  <input 
                    type="email" 
                    placeholder="Enter your email address..." 
                    className="flex-1 bg-transparent px-6 py-4 text-white placeholder:text-white/60 outline-none text-base font-bold"
                  />
                  <button type="button" className="bg-white hover:bg-teal-600 text-purple-600 hover:text-white font-extrabold px-10 py-4 rounded-xl shadow-lg transition-all active:scale-95 text-sm uppercase tracking-widest">
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

// Mock component for proper rendering of the custom icon name
const PeopleGroup = () => null;
