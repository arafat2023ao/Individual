
import React from 'react';
import { BusinessProfile } from '../types';
import { Camera, Image as ImageIcon, Upload, Save } from 'lucide-react';

interface EditFormProps {
  profile: BusinessProfile;
  setProfile: React.Dispatch<React.SetStateAction<BusinessProfile>>;
  onSave: () => void;
}

export default function EditForm({ profile, setProfile, onSave }: EditFormProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSocialChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({
      ...prev,
      socialLinks: { ...prev.socialLinks, [name]: value }
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'profileImage' | 'coverImage') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden mb-20 max-w-4xl mx-auto">
      <div className="p-10 border-b border-slate-50 bg-slate-50/50">
        <h2 className="text-4xl font-black text-slate-900 tracking-tight">প্রোফাইল সাজান</h2>
        <p className="text-slate-500 text-lg font-medium mt-2">আপনার ব্রান্ডিং উন্নত করতে তথ্যগুলো পূরণ করুন।</p>
      </div>

      <div className="p-10 space-y-12">
        {/* Visual Identity Section */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">ছবির বিন্যাস</h3>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Cover Photo Upload */}
            <div className="space-y-4">
              <label className="text-lg font-bold text-slate-700 flex items-center gap-2">
                <ImageIcon size={20} className="text-indigo-500" /> কভার ফটো আপলোড করুন
              </label>
              <div className="relative h-44 w-full rounded-[2rem] bg-slate-100 border-2 border-dashed border-slate-200 overflow-hidden group">
                {profile.coverImage ? (
                  <img src={profile.coverImage} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                    <Upload size={32} />
                    <span className="text-sm font-bold mt-2">ফটো নির্বাচন করুন</span>
                  </div>
                )}
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={(e) => handleImageUpload(e, 'coverImage')}
                  className="absolute inset-0 opacity-0 cursor-pointer z-10"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Camera className="text-white" size={32} />
                </div>
              </div>
            </div>

            {/* Profile Photo Upload */}
            <div className="space-y-4">
              <label className="text-lg font-bold text-slate-700 flex items-center gap-2">
                <Camera size={20} className="text-indigo-500" /> প্রোফাইল ফটো আপলোড করুন
              </label>
              <div className="flex items-center gap-6">
                <div className="relative w-32 h-32 rounded-full bg-slate-100 border-2 border-dashed border-slate-200 overflow-hidden group flex-shrink-0">
                  {profile.profileImage ? (
                    <img src={profile.profileImage} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                      <Upload size={24} />
                    </div>
                  )}
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={(e) => handleImageUpload(e, 'profileImage')}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Camera className="text-white" size={24} />
                  </div>
                </div>
                <p className="text-slate-400 text-sm font-medium leading-tight">
                  বৃত্তাকার ফটোর জন্য আপনার নিজের একটি সুন্দর ছবি আপলোড করুন। (JPG/PNG)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Basic Information */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">ব্যক্তিগত ও ব্যবসায়িক তথ্য</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-500 uppercase ml-1">আপনার নাম</label>
              <input name="name" value={profile.name} onChange={handleChange} className="w-full px-6 py-5 rounded-[1.5rem] bg-slate-50 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-lg" placeholder="যেমন: আরিফ হোসেন" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-500 uppercase ml-1">পদবী</label>
              <input name="title" value={profile.title} onChange={handleChange} className="w-full px-6 py-5 rounded-[1.5rem] bg-slate-50 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-lg" placeholder="যেমন: প্রোপ্রাইটর" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-500 uppercase ml-1">কোম্পানির নাম</label>
              <input name="businessName" value={profile.businessName} onChange={handleChange} className="w-full px-6 py-5 rounded-[1.5rem] bg-slate-50 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-lg" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-black text-slate-500 uppercase ml-1">ঠিকানা</label>
              <input name="location" value={profile.location} onChange={handleChange} className="w-full px-6 py-5 rounded-[1.5rem] bg-slate-50 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-bold text-lg" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-black text-slate-500 uppercase ml-1">আপনার সম্পর্কে কিছু কথা</label>
            <textarea name="about" value={profile.about} onChange={handleChange} rows={6} className="w-full px-6 py-5 rounded-[2rem] bg-slate-50 border-2 border-transparent focus:border-indigo-500 outline-none transition-all font-medium text-lg" />
          </div>
        </section>

        {/* Social Media */}
        <section className="space-y-8">
          <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
            <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">যোগাযোগ মাধ্যম</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">ফেসবুক লিংক</label>
              <input name="facebook" value={profile.socialLinks.facebook} onChange={handleSocialChange} placeholder="https://..." className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none outline-none font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">হোয়াটসঅ্যাপ নম্বর</label>
              <input name="whatsapp" value={profile.socialLinks.whatsapp} onChange={handleSocialChange} placeholder="88017..." className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none outline-none font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">টেলিগ্রাম ইউজারনেম</label>
              <input name="telegram" value={profile.socialLinks.telegram} onChange={handleSocialChange} placeholder="username" className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none outline-none font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">ইনস্টাগ্রাম লিংক</label>
              <input name="instagram" value={profile.socialLinks.instagram} onChange={handleSocialChange} placeholder="https://..." className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none outline-none font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">ফোন নম্বর</label>
              <input name="phone" value={profile.phone} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none outline-none font-medium" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-600">ওয়েবসাইট</label>
              <input name="website" value={profile.website} onChange={handleChange} className="w-full px-5 py-4 rounded-2xl bg-slate-50 border-none outline-none font-medium" />
            </div>
          </div>
        </section>

        <div className="pt-10">
          <button 
            onClick={onSave}
            className="w-full py-6 bg-indigo-600 hover:bg-indigo-700 text-white font-black text-2xl rounded-[2.5rem] shadow-2xl shadow-indigo-200 transition-all transform active:scale-95 flex items-center justify-center gap-3"
          >
            <Save size={28} /> পাবলিশ করুন
          </button>
        </div>
      </div>
    </div>
  );
}
