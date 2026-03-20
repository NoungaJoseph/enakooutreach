import Link from "next/link";
import { Heart, MapPin, Phone, Mail, ArrowRight, Facebook, Twitter, Instagram, Music2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white">
      <div className="border-t border-gray-100 py-20 lg:py-28">
        <div className="container mx-auto px-4 md:px-6 grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          
          <div className="space-y-8">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative">
                <Heart className="h-8 w-8 text-teal-400 fill-teal-400 group-hover:scale-110 transition-transform" />
                <div className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-purple-600 rounded-full border-2 border-white" />
              </div>
              <span className="font-heading font-extrabold text-2xl tracking-tighter text-gray-900">Donaty</span>
            </Link>
            <p className="text-gray-500 text-[15px] leading-relaxed font-medium">
              We are a non-profit charity organization dedicated to helping people in need and building sustainable communities for a better future.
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
            <h4 className="font-heading font-extrabold text-xl text-gray-900 tracking-tight">Useful Links</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Home Page
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Who We Are
                </Link>
              </li>
              <li>
                <Link href="/campaigns" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Our Campaigns
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Latest News
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-xl text-gray-900 tracking-tight">Support Us</h4>
            <ul className="space-y-4">
              <li>
                <Link href="/donate" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Make a Donation
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Become a Volunteer
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Help Education
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-500 hover:text-purple-600 font-bold text-sm flex items-center gap-3 group transition-all">
                  <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition-transform" /> 
                  Our Partnerships
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="font-heading font-extrabold text-xl text-gray-900 tracking-tight">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 group-hover:bg-teal-400 transition-colors">
                  <MapPin className="w-5 h-5 text-teal-500 group-hover:text-white" />
                </div>
                <div>
                  <h5 className="font-extrabold text-gray-900 text-sm">Location</h5>
                  <p className="text-[13px] font-medium text-gray-500">123 Hope Street, Charity City</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 group-hover:bg-teal-400 transition-colors">
                  <Phone className="w-5 h-5 text-teal-500 group-hover:text-white" />
                </div>
                <div>
                  <h5 className="font-extrabold text-gray-900 text-sm">Phone Call</h5>
                  <p className="text-[13px] font-medium text-gray-500">+1 (555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100 group-hover:bg-teal-400 transition-colors">
                  <Mail className="w-5 h-5 text-teal-500 group-hover:text-white" />
                </div>
                <div>
                  <h5 className="font-extrabold text-gray-900 text-sm">Email Address</h5>
                  <p className="text-[13px] font-medium text-gray-500">info@donaty.org</p>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      <div className="bg-[#1f2937] py-6">
        <div className="container mx-auto px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm font-bold text-gray-400">
            Donaty &copy; {new Date().getFullYear()} All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-widest">Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
