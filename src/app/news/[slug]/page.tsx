"use client";

import Link from "next/link";
import { ArrowLeft, Share2, Calendar, User } from "lucide-react";
import { newsArticles } from "@/lib/data";
import { useParams } from "next/navigation";

export default function NewsDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const article = newsArticles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="flex flex-col w-full bg-white min-h-screen justify-center items-center">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-extrabold text-gray-900">Article Not Found</h1>
          <p className="text-gray-500 text-lg">Sorry, we couldn't find the article you're looking for.</p>
          <Link
            href="/news"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 px-8 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> Back to News
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero Image */}
      <section className="relative w-full h-96 md:h-[500px] overflow-hidden bg-gray-900">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${article.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900" />
        
        {/* Back Button */}
        <Link
          href="/news"
          className="absolute top-8 left-8 z-20 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-lg transition-all shadow-lg"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        
        {/* Tag Badge */}
        <div className="absolute bottom-8 left-8 z-20">
          <span className="bg-purple-600 text-white text-sm font-extrabold px-4 py-2 rounded-lg uppercase tracking-widest shadow-xl">
            {article.tag}
          </span>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          {/* Header */}
          <div className="space-y-6 mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              {article.title}
            </h1>
            
            {/* Meta Information */}
            <div className="flex flex-wrap items-center gap-6 text-gray-500 font-medium border-b border-gray-100 pb-6">
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-teal-600" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <User className="w-4 h-4 text-teal-600" />
                By {article.author}
              </span>
              <button className="ml-auto flex items-center gap-2 text-teal-600 hover:text-teal-700 font-extrabold transition-all">
                <Share2 className="w-4 h-4" /> Share
              </button>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none mb-16">
            <div
              className="text-gray-700 leading-relaxed space-y-6 font-medium article-content"
              dangerouslySetInnerHTML={{ __html: article.fullContent }}
            />
          </div>

          {/* Call to Action */}
          <div className="bg-gradient-to-r from-teal-50 to-purple-50 p-10 rounded-2xl border border-teal-100 space-y-4 mb-16">
            <h3 className="font-heading text-2xl font-extrabold text-gray-900">Ready to Make a Difference?</h3>
            <p className="text-gray-700 font-medium">
              Every story we share represents a real opportunity to create impact. Learn more about our campaigns 
              and find a cause that resonates with you.
            </p>
            <div className="flex gap-4">
              <Link
                href="/campaigns"
                className="bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 px-8 rounded-lg transition-all shadow-lg"
              >
                View Campaigns
              </Link>
              <Link
                href="/donate"
                className="bg-white hover:bg-gray-50 text-teal-600 font-extrabold py-4 px-8 rounded-lg border-2 border-teal-600 transition-all"
              >
                Donate Now
              </Link>
            </div>
          </div>

          {/* Related Articles */}
          <div className="border-t border-gray-100 pt-12">
            <h3 className="font-heading text-2xl font-extrabold text-gray-900 mb-8">More Stories</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {newsArticles
                .filter((a) => a.slug !== article.slug)
                .slice(0, 2)
                .map((a) => (
                  <Link key={a.slug} href={`/news/${a.slug}`} className="group">
                    <div className="relative h-40 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all mb-4">
                      <div
                        className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500 img-bw group-hover:filter-none"
                        style={{ backgroundImage: `url('${a.image}')` }}
                      />
                    </div>
                    <h4 className="font-heading font-extrabold text-lg text-gray-900 group-hover:text-teal-600 transition-colors line-clamp-2">
                      {a.title}
                    </h4>
                    <p className="text-sm text-gray-500 mt-2">{a.date}</p>
                  </Link>
                ))}
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-16 text-center">
            <Link
              href="/news"
              className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-extrabold text-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" /> Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
