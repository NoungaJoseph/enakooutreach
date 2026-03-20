"use client";

import Link from "next/link";
import { ArrowRight, ChevronRight, Calendar, User, Search } from "lucide-react";

const newsItems = [
  {
    image: "/images/article-1.jpg",
    tag: "Education",
    title: "15 Charities for Clean Water Working to Transform Lives",
    desc: "Access to clean water is a fundamental human right. Explore how our clean water initiatives are making a difference in rural communities.",
    date: "March 15, 2026",
    author: "Sarah J."
  },
  {
    image: "/images/article-2.jpg",
    tag: "Health",
    title: "Positive Health Outcomes Through Community Engagement",
    desc: "Our latest medical camps have reached over 5,000 families, providing essential vaccinations and maternal health support.",
    date: "February 28, 2026",
    author: "David C."
  },
  {
    image: "/images/article-3.jpg",
    tag: "Humanity",
    title: "How Charity Schools Are Reshaping Communities",
    desc: "Education is the bridge to a brighter future. We've opened three new schools this year, focusing on digital literacy.",
    date: "January 10, 2026",
    author: "Elena R."
  },
  {
    image: "/images/campaign-education.jpg",
    tag: "Scholarship",
    title: "New Scholarship Program Launched for STEM Students",
    desc: "We are proud to announce our new scholarship program specifically for students pursuing science and technology degrees.",
    date: "December 22, 2025",
    author: "Sarah J."
  }
];

export default function NewsPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-20 lg:py-32 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('/images/cta-bg.jpg')] bg-cover bg-center" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center max-w-3xl space-y-4">
          <span className="text-teal-400 font-extrabold text-[12px] uppercase tracking-[0.4em] block">Our Blog</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tighter">Latest News & Articles</h1>
          <p className="text-gray-300 text-lg font-medium">Keep up to date with the latest stories from our global community.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            
            {/* Articles List */}
            <div className="lg:w-2/3 space-y-16">
              {newsItems.map((item, i) => (
                <article key={i} className="group flex flex-col md:flex-row gap-8 items-start border-b border-gray-100 pb-16 last:border-0">
                  <div className="md:w-5/12 relative aspect-[4/3] rounded-3xl overflow-hidden shadow-xl shrink-0 group">
                    <div className="absolute inset-0 bg-cover bg-center img-bw group-hover:filter-none transition-all duration-700 transform group-hover:scale-110" style={{ backgroundImage: `url('${item.image}')` }} />
                    <span className="absolute top-4 left-4 bg-purple-600 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-lg">{item.tag}</span>
                  </div>
                  <div className="md:w-7/12 space-y-4">
                    <div className="flex items-center gap-5 text-gray-400 text-xs font-bold uppercase tracking-widest">
                      <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-teal-400" /> {item.date}</span>
                      <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-teal-400" /> {item.author}</span>
                    </div>
                    <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-gray-900 group-hover:text-purple-600 transition-colors leading-tight tracking-tight">
                      {item.title}
                    </h2>
                    <p className="text-gray-500 text-base leading-relaxed font-medium">
                      {item.desc}
                    </p>
                    <Link href={`/news/${i}`} className="inline-flex items-center gap-2 text-sm font-extrabold text-gray-900 hover:text-teal-500 transition-all group/link pt-2">
                      Read full article <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            {/* Sidebar */}
            <aside className="lg:w-1/3 space-y-12">
              {/* Search */}
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-5">
                <h3 className="font-heading font-extrabold text-xl text-gray-900 tracking-tight">Search News</h3>
                <div className="relative">
                  <input type="text" placeholder="Search articles..." className="w-full bg-white px-6 py-4 rounded-xl border border-gray-200 outline-none focus:border-teal-400 focus:ring-4 focus:ring-teal-400/10 transition-all font-bold text-sm" />
                  <button className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-purple-600">
                    <Search className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-5">
                <h3 className="font-heading font-extrabold text-xl text-gray-900 tracking-tight">Categories</h3>
                <ul className="space-y-3">
                  {["Charity", "Education", "Healthcare", "Humanity", "Water Relief"].map((cat, i) => (
                    <li key={i}>
                      <button className="flex items-center justify-between w-full group py-1 text-sm font-bold text-gray-600 hover:text-purple-600 transition-all">
                        <span className="flex items-center gap-2"><ChevronRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> {cat}</span>
                        <span className="text-[10px] bg-white border border-gray-200 px-2.5 py-1 rounded-full text-gray-400 font-extrabold">{Math.floor(Math.random() * 20) + 5}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tag Cloud */}
              <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-5">
                <h3 className="font-heading font-extrabold text-xl text-gray-900 tracking-tight">Popular Tags</h3>
                <div className="flex flex-wrap gap-2">
                  {["Clean Water", "Kids", "Donation", "Volunteer", "NGO", "Support", "Global"].map((tag, i) => (
                    <span key={i} className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs font-bold text-gray-600 hover:bg-teal-400 hover:text-white hover:border-teal-400 cursor-pointer transition-all">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </div>
  );
}
