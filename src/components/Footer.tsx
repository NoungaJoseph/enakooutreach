import Link from "next/link";
import { Heart, MapPin, Phone, Mail, ArrowRight, Facebook, Twitter, Instagram, Music2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#3B3E45] text-white">
      <div className="border-t border-gray-700 py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2.5 group">
              <img src="/images/outreach logo.png" alt="E-NAKO Logo" className="h-10 w-auto group-hover:scale-110 transition-transform" />
            </Link>
            <p className="text-gray-200 text-[15px] leading-relaxed font-medium">
              E-NAKO Outreach is a community-focused charity supporting local projects in Cameroon: clean water, education, scholarships, and teacher support.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-social-facebook text-white flex items-center justify-center hover:-translate-y-1 transition-all shadow-md">
                <Facebook className="w-5 h-5 fill-current" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-social-twitter text-white flex items-center justify-center hover:-translate-y-1 transition-all shadow-md">
                <Twitter className="w-5 h-5 fill-current" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-social-instagram text-white flex items-center justify-center hover:-translate-y-1 transition-all shadow-md">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-social-tiktok text-white flex items-center justify-center hover:-translate-y-1 transition-all shadow-md">
                <Music2 className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-xl text-white tracking-tight">Useful Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-200 hover:text-white font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Who We Are
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Our Campaigns
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Latest News
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-xl text-white tracking-tight">Support Us</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/donate" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Make a Donation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Become a Volunteer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Help Education
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-600 group-hover:translate-x-1 transition-transform" /> 
                  Our Partnerships
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-xl text-white tracking-tight">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 group-hover:bg-teal-600 transition-colors">
                  <MapPin className="w-5 h-5 text-teal-500 group-hover:text-white" />
                </div>
                <div>
                  <h5 className="font-extrabold text-white text-sm">Location</h5>
                  <p className="text-[13px] font-medium text-gray-200">Ancient college de Travailleur</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 group-hover:bg-teal-600 transition-colors">
                  <Phone className="w-5 h-5 text-teal-500 group-hover:text-white" />
                </div>
                <div>
                  <h5 className="font-extrabold text-white text-sm">Phone Call</h5>
                  <p className="text-[13px] font-medium text-gray-200">(+237) 656968374 / (+237) 670671249</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 group-hover:bg-teal-600 transition-colors">
                  <Mail className="w-5 h-5 text-teal-500 group-hover:text-white" />
                </div>
                <div>
                  <h5 className="font-extrabold text-white text-sm">Email Address</h5>
                  <p className="text-[13px] font-medium text-gray-200">enakocompanyltd@gmail.com</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      <div className="bg-[#3B3E45] py-6">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-bold text-gray-200">
            E-NAKO OUTREACH &copy; {new Date().getFullYear()} All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link href="/privacy" className="text-xs font-bold text-gray-200 hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</Link>
            <Link href="/terms" className="text-xs font-bold text-gray-200 hover:text-white transition-colors uppercase tracking-widest">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
