
import React from 'react';
import { BusinessProfile } from '../types';
import { 
  Mail, Phone, Globe, MapPin, Briefcase, 
  Facebook, Linkedin, MessageCircle, Send, Instagram, ExternalLink
} from 'lucide-react';

export default function ProfileCard({ profile }: { profile: BusinessProfile }) {
  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* LUXURY ANIMATED STYLES */}
      <style>
        {`
          @keyframes border-rotate {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          /* Profile Image Running Border */
          .profile-border-anim {
            position: absolute;
            inset: -6px;
            background: conic-gradient(
              #ff0000, #ff7300, #fffb00, #48ff00, #00ffd5, #002bff, #7a00ff, #ff00c8, #ff0000
            );
            border-radius: 50%;
            animation: border-rotate 3s linear infinite;
          }

          @keyframes ultra-glow {
            0%, 100% { background-position: 0% 50%; filter: drop-shadow(0 0 8px rgba(99, 102, 241, 0.3)); }
            50% { background-position: 100% 50%; filter: drop-shadow(0 0 20px rgba(236, 72, 153, 0.5)); }
          }
          .premium-glow {
            background: linear-gradient(
              45deg, 
              #818cf8, #c084fc, #fb7185, #818cf8
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent;
            animation: ultra-glow 8s linear infinite;
          }

          .social-item {
            transition: all 0.2s ease;
          }
          .social-item:hover {
            background-color: rgba(99, 102, 241, 0.05);
            transform: translateY(-2px);
          }
        `}
      </style>

      {/* Main Card */}
      <div className="bg-white rounded-[2.5rem] shadow-xl border border-slate-100 overflow-hidden">
        {/* Compact Cover Section */}
        <div 
          className="h-64 bg-cover bg-center relative"
          style={{ backgroundImage: `url(${profile.coverImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
        </div>
        
        <div className="px-8 pb-10 text-center">
          {/* Profile Image with Running Border */}
          <div className="relative -mt-24 mb-6 flex justify-center">
            <div className="relative w-44 h-44">
              <div className="profile-border-anim"></div>
              <div className="relative w-full h-full rounded-full border-[5px] border-white shadow-xl overflow-hidden bg-white">
                <img 
                  src={profile.profileImage} 
                  alt={profile.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute bottom-3 right-3 w-7 h-7 bg-emerald-500 border-4 border-white rounded-full shadow-md z-10"></div>
            </div>
          </div>

          {/* Name - Reverted to solid style */}
          <h2 className="text-5xl font-black text-slate-900 tracking-tighter mb-2">
            {profile.name}
          </h2>
          
          {/* Title - Reverted to solid style */}
          <div className="text-indigo-600 font-bold text-lg mb-6 uppercase tracking-widest">
            {profile.title}
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-6 text-slate-500 font-bold mb-8">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
              <Briefcase size={18} className="text-indigo-500" />
              <span>{profile.businessName}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-full border border-slate-100">
              <MapPin size={18} className="text-rose-500" />
              <span>{profile.location}</span>
            </div>
          </div>

          {/* Compact Contact Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-xl mx-auto">
            <a href={`tel:${profile.phone}`} className="flex items-center justify-center gap-3 bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-indigo-600 transition-all font-black text-xl shadow-lg active:scale-95">
              <Phone size={22} /> কল করুন
            </a>
            <a href={`mailto:${profile.email}`} className="flex items-center justify-center gap-3 bg-white text-slate-900 border-2 border-slate-100 px-8 py-4 rounded-2xl hover:border-indigo-500 transition-all font-black text-xl active:scale-95">
              <Mail size={22} /> ইমেইল
            </a>
          </div>
        </div>
      </div>

      {/* Social Hub - Single Contained Border Section */}
      <div className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden shadow-sm">
        <div className="flex flex-wrap items-center divide-x divide-slate-100">
          {[
            { icon: Facebook, color: 'text-blue-600', link: profile.socialLinks.facebook, label: 'Facebook' },
            { icon: MessageCircle, color: 'text-emerald-500', link: `https://wa.me/${profile.socialLinks.whatsapp}`, label: 'WhatsApp' },
            { icon: Send, color: 'text-sky-500', link: `https://t.me/${profile.socialLinks.telegram}`, label: 'Telegram' },
            { icon: Instagram, color: 'text-pink-600', link: profile.socialLinks.instagram, label: 'Instagram' },
            { icon: Linkedin, color: 'text-blue-800', link: profile.socialLinks.linkedin, label: 'LinkedIn' }
          ].filter(soc => soc.link).map((soc, i) => (
            <a 
              key={i} 
              href={soc.link} 
              target="_blank" 
              className="flex-1 flex flex-col items-center justify-center py-5 px-2 social-item gap-2 group min-w-[80px]"
            >
              <soc.icon size={26} className={`${soc.color} group-hover:scale-110 transition-transform`} strokeWidth={2.5} />
              <span className="text-slate-500 font-bold text-[10px] uppercase tracking-wider group-hover:text-slate-900">
                {soc.label}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* About Section */}
      <div className="bg-slate-950 p-10 rounded-[2.5rem] shadow-2xl border border-white/5 overflow-hidden">
        <h3 className="text-2xl font-black text-white mb-6 flex items-center gap-3">
          <div className="w-1.5 h-8 bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.8)]"></div>
          আমার সম্পর্কে
        </h3>
        
        <div className="bg-white/5 p-8 rounded-2xl border border-white/5">
          <p className="premium-glow leading-relaxed text-2xl whitespace-pre-wrap font-black tracking-tight text-center sm:text-left">
            {profile.about}
          </p>
        </div>

        {profile.website && (
          <div className="mt-8 text-center border-t border-white/10 pt-8">
            <a href={profile.website} target="_blank" className="inline-flex items-center gap-2 text-indigo-400 font-bold text-xl hover:text-white transition-colors">
              <Globe size={24} />
              <span>{profile.website.replace('https://', '')}</span>
              <ExternalLink size={16} />
            </a>
          </div>
        )}
      </div>

      <footer className="text-center text-slate-400 font-bold tracking-widest uppercase text-[10px] opacity-50">
        Premium Identity System
      </footer>
    </div>
  );
}
