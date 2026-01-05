
import React, { useState, useEffect } from 'react';
import { BusinessProfile, ViewMode } from './types';
import ProfileCard from './components/ProfileCard';
import EditForm from './components/EditForm';
import { Save, Edit3, Share2, Eye, CheckCircle2, ShieldCheck } from 'lucide-react';

const DEFAULT_PROFILE: BusinessProfile = {
  name: "আপনার নাম",
  title: "ব্যবসার ধরন/পদবী",
  about: "আপনার সম্পর্কে এবং আপনার ব্যবসা সম্পর্কে কিছু তথ্য এখানে লিখুন।",
  email: "example@email.com",
  phone: "01700-000000",
  website: "www.yourbusiness.com",
  location: "ঢাকা, বাংলাদেশ",
  businessName: "আপনার কোম্পানির নাম",
  experience: "",
  skills: [],
  socialLinks: {
    facebook: "",
    linkedin: "",
    twitter: "",
    whatsapp: "",
    telegram: ""
  },
  profileImage: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=400&h=400&fit=crop",
  coverImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80"
};

export default function App() {
  const [profile, setProfile] = useState<BusinessProfile>(() => {
    const saved = localStorage.getItem('biz_profile_v2');
    return saved ? JSON.parse(saved) : DEFAULT_PROFILE;
  });

  const [mode, setMode] = useState<ViewMode>('preview');
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const [showConsentGuide, setShowConsentGuide] = useState(false);

  const isPublicView = new URLSearchParams(window.location.search).get('view') === 'public';

  useEffect(() => {
    localStorage.setItem('biz_profile_v2', JSON.stringify(profile));
    
    // Auto-show guide for public visitors who haven't accepted yet
    if (isPublicView && !localStorage.getItem('biz_ready')) {
      setShowConsentGuide(true);
    }
  }, [profile, isPublicView]);

  const handleSave = () => {
    setMode('preview');
    setToastMsg("প্রোফাইল সফলভাবে পাবলিশ করা হয়েছে!");
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const handleShare = () => {
    const baseUrl = window.location.href.split('?')[0];
    const shareUrl = `${baseUrl}?view=public`;
    
    navigator.clipboard.writeText(shareUrl).then(() => {
      setToastMsg("পাবলিক লিংক কপি করা হয়েছে!");
      setShowToast(true);
      setTimeout(() => setShowToast(false), 3000);
    });
  };

  const startProfileView = () => {
    localStorage.setItem('biz_ready', 'true');
    setShowConsentGuide(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20 font-sans selection:bg-indigo-100 selection:text-indigo-700">
      {/* PROFESSIONAL ONBOARDING FOR PUBLIC VISITORS */}
      {showConsentGuide && (
        <div className="fixed inset-0 z-[200] bg-indigo-600 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-[3rem] p-8 sm:p-12 max-w-lg w-full shadow-2xl space-y-8 text-center animate-in zoom-in-95 duration-500">
            <div className="w-24 h-24 bg-indigo-50 rounded-[2rem] flex items-center justify-center mx-auto text-indigo-600 shadow-inner">
              <ShieldCheck size={48} />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-3xl font-black text-slate-900 leading-tight">
                প্রোফাইলটি লোড হচ্ছে...
              </h2>
              <p className="text-slate-600 text-lg font-medium leading-relaxed">
                নিরাপত্তার জন্য আপনার স্ক্রিনে একটি <span className="text-indigo-600 font-bold">Google Consent</span> বক্স আসতে পারে।
              </p>
            </div>

            <div className="bg-slate-50 rounded-3xl p-6 border-2 border-slate-100 text-left space-y-4">
              <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">কী করতে হবে?</p>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 font-bold">১</div>
                <p className="text-slate-700 font-bold">বক্সের বাম পাশের ছোট ঘরে টিক (✓) চিহ্ন দিন।</p>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 font-bold">২</div>
                <p className="text-slate-700 font-bold">নিচে থাকা "Continue" বাটনে ক্লিক করুন।</p>
              </div>
            </div>

            <button 
              onClick={startProfileView}
              className="w-full py-5 bg-indigo-600 text-white rounded-[2rem] font-black text-xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 active:scale-95 flex items-center justify-center gap-3"
            >
              <CheckCircle2 size={24} />
              আমি বুঝতে পেরেছি
            </button>
            
            <p className="text-slate-400 text-sm font-bold">এটি শুধুমাত্র প্রথমবার ভিজিট করার সময় প্রয়োজন হয়।</p>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <span className="text-white font-black text-xl">B</span>
            </div>
            <h1 className="text-2xl font-black text-slate-900 tracking-tight hidden sm:block">
              BizProfile <span className="text-indigo-600">Pro</span>
            </h1>
          </div>
          
          <div className="flex gap-3">
            {!isPublicView && (
              mode === 'preview' ? (
                <button
                  onClick={() => setMode('edit')}
                  className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl transition-all font-bold shadow-xl shadow-indigo-100 active:scale-95"
                >
                  <Edit3 size={20} />
                  এডিট প্রোফাইল
                </button>
              ) : (
                <button
                  onClick={handleSave}
                  className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl transition-all font-bold shadow-xl shadow-emerald-100 active:scale-95"
                >
                  <Save size={20} />
                  সেভ করুন
                </button>
              )
            )}
            {isPublicView && (
               <div className="flex items-center gap-2 text-slate-400 font-bold bg-slate-100 px-4 py-2 rounded-xl text-sm">
                 <Eye size={16} /> পাবলিক ভিউ
               </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 mt-10">
        {(mode === 'preview' || isPublicView) ? (
          <div className="animate-in fade-in zoom-in-95 duration-500">
            <ProfileCard profile={profile} />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
            <EditForm profile={profile} setProfile={setProfile} onSave={handleSave} />
          </div>
        )}
      </main>

      {!isPublicView && mode === 'preview' && (
        <button 
          onClick={handleShare}
          className="fixed bottom-8 right-8 bg-slate-900 text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-90 transition-all flex items-center gap-3 group"
        >
          <Share2 size={24} />
          <span className="font-bold pr-2 max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300">শেয়ার লিংক কপি করুন</span>
        </button>
      )}

      {showToast && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-slate-900/90 backdrop-blur-md text-white px-8 py-4 rounded-2xl shadow-2xl z-[100] flex items-center gap-3 animate-in slide-in-from-bottom-10 fade-in duration-300">
          <span className="font-bold">{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
