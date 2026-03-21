"use client";

import Link from "next/link";
import { ArrowLeft, Heart, Share2, Calendar } from "lucide-react";
import { campaigns } from "@/lib/data";
import { useParams } from "next/navigation";

export default function CampaignDetailPage() {
  const params = useParams();
  const slug = params.slug as string;
  
  const campaign = campaigns.find((c) => c.slug === slug);

  if (!campaign) {
    return (
      <div className="flex flex-col w-full bg-white min-h-screen justify-center items-center">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-extrabold text-gray-900">Campaign Not Found</h1>
          <p className="text-gray-500 text-lg">Sorry, we couldn't find the campaign you're looking for.</p>
          <Link
            href="/campaigns"
            className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 px-8 rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" /> Back to Campaigns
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
          style={{ backgroundImage: `url('${campaign.image}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900" />
        
        {/* Back Button */}
        <Link
          href="/campaigns"
          className="absolute top-8 left-8 z-20 bg-white/90 hover:bg-white text-gray-900 p-3 rounded-lg transition-all shadow-lg"
        >
          <ArrowLeft className="w-6 h-6" />
        </Link>
        
        {/* Category Badge */}
        <div className="absolute bottom-8 left-8 z-20">
          <span className="bg-teal-600 text-white text-sm font-extrabold px-4 py-2 rounded-lg uppercase tracking-widest shadow-xl">
            {campaign.category}
          </span>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          {/* Header */}
          <div className="space-y-6 mb-12">
            <h1 className="font-heading text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              {campaign.title}
            </h1>
            <p className="text-gray-600 text-xl font-medium leading-relaxed">
              {campaign.description}
            </p>
          </div>

          {/* Progress Bar & Stats */}
          <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100 mb-12 space-y-6">
            <div className="space-y-3">
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div className="bg-teal-600 h-full rounded-full transition-all duration-1000" style={{ width: "0%" }} />
              </div>
              <div className="flex justify-between items-center text-sm font-extrabold">
                <div className="flex flex-col">
                  <span className="text-gray-400 uppercase tracking-widest text-xs mb-1">Raised</span>
                  <span className="text-gray-900 text-lg">XAF {campaign.raised.toLocaleString()}</span>
                </div>
                <div className="text-teal-600 bg-teal-50 px-4 py-2 rounded-md">0%</div>
                <div className="flex flex-col items-end">
                  <span className="text-gray-400 uppercase tracking-widest text-xs mb-1">Goal</span>
                  <span className="text-gray-900 text-lg">XAF {campaign.goal.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <Link
                href="/donate"
                className="flex-1 text-center bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-5 rounded-lg transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
              >
                <Heart className="w-5 h-5 fill-white" /> Donate Now
              </Link>
              <button className="flex-1 text-center border-2 border-gray-200 text-gray-700 font-extrabold py-5 rounded-lg hover:border-teal-400 hover:text-teal-600 transition-all active:scale-95 flex items-center justify-center gap-2">
                <Share2 className="w-5 h-5" /> Share
              </button>
            </div>
          </div>

          {/* Full Content */}
          <div className="prose prose-lg max-w-none">
            <div
              className="text-gray-700 leading-relaxed space-y-6 font-medium"
              dangerouslySetInnerHTML={{ __html: campaign.fullContent }}
            />
          </div>

          {/* Impact Callout */}
          <div className="mt-16 bg-gradient-to-r from-teal-50 to-purple-50 p-10 rounded-2xl border border-teal-100 space-y-4">
            <h3 className="font-heading text-2xl font-extrabold text-gray-900">Your Impact Matters</h3>
            <p className="text-gray-700 font-medium">
              Every donation, no matter the size, directly contributes to transforming lives and communities. 
              Our commitment to transparency means you'll see exactly how your contribution creates impact.
            </p>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-extrabold py-4 px-8 rounded-lg transition-all shadow-lg"
            >
              <Heart className="w-5 h-5 fill-white" /> Make a Donation
            </Link>
          </div>

          {/* Related Campaigns */}
          <div className="mt-16 border-t border-gray-100 pt-12">
            <h3 className="font-heading text-2xl font-extrabold text-gray-900 mb-8">Other Campaigns</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {campaigns.slice(0, 2).map((c) => (
                <Link key={c.slug} href={`/campaigns/${c.slug}`} className="group">
                  <div className="relative h-40 rounded-xl overflow-hidden shadow-md group-hover:shadow-xl transition-all mb-4">
                    <div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500 img-bw group-hover:filter-none"
                      style={{ backgroundImage: `url('${c.image}')` }}
                    />
                  </div>
                  <h4 className="font-heading font-extrabold text-lg text-gray-900 group-hover:text-teal-600 transition-colors">
                    {c.title}
                  </h4>
                </Link>
              ))}
            </div>
          </div>

          {/* Back Button */}
          <div className="mt-16 text-center">
            <Link
              href="/campaigns"
              className="inline-flex items-center gap-2 text-teal-600 hover:text-teal-700 font-extrabold text-lg transition-all"
            >
              <ArrowLeft className="w-5 h-5" /> Back to All Campaigns
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
