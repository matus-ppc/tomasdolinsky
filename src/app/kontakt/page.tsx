"use client";

import { MapPin, Phone, Mail, Camera, MessageCircle, UploadCloud } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-off-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif text-hunter font-bold mb-4">
            Začnite svoj projekt ešte dnes
          </h1>
          <p className="text-hunter/80 max-w-2xl mx-auto text-lg pt-2">
            Napíšte mi a rád sa s vami stretnem na nezáväznej konzultácii. Vaša vysnívaná záhrada je bližšie, než si myslíte.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-sage/20">
            <h2 className="text-2xl font-serif font-bold text-hunter mb-8">Zanechajte mi správu</h2>
            <form className="space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-hunter">Meno a priezvisko</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 bg-off-white border border-sage/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow"
                    placeholder="Ján Novák"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-hunter">Telefón</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 bg-off-white border border-sage/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow"
                    placeholder="+421 900 000 000"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-hunter">E-mail</label>
                <input 
                  type="email" 
                  id="email" 
                  className="w-full px-4 py-3 bg-off-white border border-sage/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow"
                  placeholder="jan.novak@example.com"
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-hunter">Typ služby</label>
                <select 
                  id="service" 
                  className="w-full px-4 py-3 bg-off-white border border-sage/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow text-hunter/80"
                >
                  <option value="">Vyberte o akú službu máte záujem</option>
                  <option value="navrh">Návrh záhrady</option>
                  <option value="realizacia">Realizácia na kľúč</option>
                  <option value="udrzba">Pravidelná údržba</option>
                  <option value="zavlahy">Závlahový systém</option>
                  <option value="ine">Iné / Konzultácia</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-hunter">Nahrajte fotku pozemku alebo plán (nepovinné)</label>
                <div className="w-full px-4 py-6 border-2 border-dashed border-sage/50 rounded-xl bg-off-white hover:bg-sage/5 transition-colors flex flex-col items-center justify-center cursor-pointer group">
                  <UploadCloud className="w-8 h-8 text-sage group-hover:text-terracotta transition-colors mb-2" />
                  <span className="text-sm text-hunter/70 text-center">Kliknite pre nahratie súboru <br/> <span className="text-xs opacity-70">(.jpg, .png, .pdf max 5MB)</span></span>
                  <input type="file" className="hidden" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-hunter">Vaša správa</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 bg-off-white border border-sage/30 rounded-xl focus:outline-none focus:ring-2 focus:ring-terracotta/50 transition-shadow resize-none"
                  placeholder="Ako si predstavujete vašu záhradu?"
                ></textarea>
              </div>

              <button 
                type="button" 
                className="w-full py-4 bg-hunter text-white font-medium rounded-xl hover:bg-[#2c4430] transition-colors shadow-md"
              >
                Odoslať dopyt
              </button>

            </form>
          </div>

          {/* Contact Details & Map */}
          <div className="flex flex-col gap-10">
            
            {/* Info Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="bg-sage/10 p-6 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full shrink-0 text-terracotta shadow-sm">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-hunter mb-1">Kde pôsobíme</h3>
                    <p className="text-hunter/70 text-sm">Filipovo, Banskobystrický kraj a blízke okolie</p>
                  </div>
               </div>
               <div className="bg-sage/10 p-6 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full shrink-0 text-terracotta shadow-sm">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-hunter mb-1">Telefón</h3>
                    <p className="text-hunter/70 text-sm"><a href="tel:+421900000000" className="hover:text-terracotta transition-colors">+421 900 000 000</a></p>
                  </div>
               </div>
               <div className="bg-sage/10 p-6 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full shrink-0 text-terracotta shadow-sm">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-hunter mb-1">E-mail</h3>
                    <p className="text-hunter/70 text-sm"><a href="mailto:info@tomaszahrady.sk" className="hover:text-terracotta transition-colors">info@tomaszahrady.sk</a></p>
                  </div>
               </div>
               <div className="bg-sage/10 p-6 rounded-2xl flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full shrink-0 text-terracotta shadow-sm flex items-center justify-center">
                    <div className="flex gap-2">
                       <Camera className="w-5 h-5" />
                       <MessageCircle className="w-5 h-5 hidden" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-hunter mb-1">Sociálne siete</h3>
                    <div className="flex gap-3 mt-1">
                      <a href="#" className="text-hunter hover:text-terracotta transition-colors"><Camera className="w-5 h-5" /></a>
                      <a href="#" className="text-hunter hover:text-terracotta transition-colors"><MessageCircle className="w-5 h-5" /></a>
                    </div>
                  </div>
               </div>
            </div>

            {/* Styled Map Placeholder */}
            <div className="flex-grow min-h-[300px] bg-sage/20 rounded-2xl overflow-hidden relative border border-sage/30">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d170347.88607153723!2d19.7431!3d48.8475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFilipovo%20Banskobystricky%20Slovakia!5e0!3m2!1ssk!2ssk!4v1711624898144!5m2!1ssk!2ssk" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "grayscale(100%) sepia(20%) hue-rotate(85deg) opacity(0.8)" }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              ></iframe>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
