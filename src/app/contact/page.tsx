"use client";

import { Mail, MapPin, Phone, Github, Twitter, Facebook, Instagram, Send } from "lucide-react";
import { contactInfo } from "@/lib/data";

export default function ContactPage() {
  return (
    <div className="flex flex-col w-full bg-white">
      {/* Hero */}
      <section className="bg-gray-900 py-24 md:py-36 relative overflow-hidden text-center">
        <div className="absolute inset-0 opacity-20 bg-[url('/images/article-water-africa.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/95" />
        <div className="container mx-auto px-4 md:px-6 relative z-10 max-w-4xl space-y-6">
          <span className="text-teal-600 font-extrabold text-[12px] uppercase tracking-[0.4em] block">Get In Touch</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tighter">Contact Our Team</h1>
          <p className="text-gray-300 text-lg md:text-xl font-medium max-w-2xl mx-auto">We value your input and are here to answer any questions you may have about our work and how to get involved.</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 md:py-32 bg-gray-50/50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start max-w-6xl mx-auto">
            
            {/* Info Side */}
            <div className="space-y-12">
              <div className="space-y-6">
                <span className="text-purple-600 font-extrabold text-[13px] uppercase tracking-[0.3em] block">Contact Us</span>
                <h2 className="font-heading text-4xl font-extrabold text-gray-900 leading-tight tracking-tighter">We Are Always Ready <span className="text-teal-600">To Hear From You!</span></h2>
                <p className="text-gray-500 text-lg font-medium leading-relaxed">
                  Have a question about a campaign? Interested in volunteering or partnering? Reach out to us and we&apos;ll get back to you within 24 hours.
                </p>
              </div>

              <div className="space-y-8">
                {[
                  { icon: MapPin, title: "Our Location", value: contactInfo.location, color: "bg-teal-600" },
                  { icon: Phone, title: "Phone Support", value: `${contactInfo.phone1} / ${contactInfo.phone2}`, color: "bg-purple-600" },
                  { icon: Mail, title: "Email Address", value: contactInfo.email, color: "bg-teal-600" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className={`w-14 h-14 rounded-2xl ${item.color} text-white flex items-center justify-center shrink-0 shadow-lg group-hover:-translate-y-1 transition-transform duration-300`}>
                      <item.icon className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="font-heading font-extrabold text-xl text-gray-900">{item.title}</h4>
                      <p className="text-gray-500 font-semibold text-sm">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div className="space-y-6 pt-4">
                <h4 className="font-heading font-extrabold text-xl text-gray-900">Follow Us Everywhere</h4>
                <div className="flex gap-4">
                  {[Facebook, Twitter, Instagram, Github].map((Icon, i) => (
                    <a key={i} href="#" className="w-12 h-12 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400 hover:text-teal-600 hover:border-teal-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                      <Icon className="w-5 h-5 fill-current" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Side */}
            <div className="w-full">
              <div className="bg-white rounded-[3rem] shadow-2xl p-10 md:p-14 border border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-teal-600/5 rounded-full translate-x-12 -translate-y-12" />
                <h3 className="font-heading text-2xl font-extrabold text-gray-900 mb-8 tracking-tight">Send Us A Message</h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[13px] font-extrabold text-gray-600 uppercase tracking-widest pl-1">Your Name</label>
                      <input type="text" placeholder="John Doe" className="w-full px-6 py-4 rounded-xl border-2 border-gray-50 bg-gray-50/30 focus:bg-white focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 outline-none transition-all font-bold text-sm text-gray-900" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[13px] font-extrabold text-gray-600 uppercase tracking-widest pl-1">Email Address</label>
                      <input type="email" placeholder="john@example.com" className="w-full px-6 py-4 rounded-xl border-2 border-gray-50 bg-gray-50/30 focus:bg-white focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 outline-none transition-all font-bold text-sm text-gray-900" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-extrabold text-gray-600 uppercase tracking-widest pl-1">Subject</label>
                    <input type="text" placeholder="How can we help?" className="w-full px-6 py-4 rounded-xl border-2 border-gray-50 bg-gray-50/30 focus:bg-white focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 outline-none transition-all font-bold text-sm text-gray-900" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[13px] font-extrabold text-gray-600 uppercase tracking-widest pl-1">Your Message</label>
                    <textarea placeholder="Tell us more about your inquiry..." className="w-full px-6 py-5 rounded-xl border-2 border-gray-50 bg-gray-50/30 focus:bg-white focus:border-teal-600 focus:ring-4 focus:ring-teal-600/10 outline-none transition-all font-bold text-sm text-gray-900 min-h-[160px] resize-none"></textarea>
                  </div>
                  <button type="button" className="group w-full bg-purple-600 hover:bg-teal-600 text-white font-extrabold py-5 rounded-xl text-base transition-all shadow-xl hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-3">
                    <Send className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    Send Message Now
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[450px] w-full bg-gray-100 relative">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.7662851968993!2d11.501!3d3.8480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf3c1b1c1c1d%3A0x1c1c1c1c1c1c1c1c!2sAncient%20college%20de%20Travailleur%2C%20Yaound%C3%A9!5e0!3m2!1sen!2scm!4v1234567890123"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </div>
  );
}
