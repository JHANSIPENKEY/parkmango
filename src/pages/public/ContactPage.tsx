import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Calendar,
  Compass
} from 'lucide-react';
import { AdminSettings } from '../../types/mango';

interface ContactPageProps {
  settings: AdminSettings | null;
}

export const ContactPage: React.FC<ContactPageProps> = ({ settings }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Orchard Guided Tour & Educational Walk',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const contact = settings?.contactDetails || {
    address: 'Park Mango Orchards, 120 Sun Valley Grove, Subtropical Agricultural Corridor',
    email: 'info@parkmango.org',
    phone: '+1 (555) 349-6264',
    visitingHours: 'Tuesday – Sunday: 8:00 AM – 5:30 PM (Advance booking required)',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-[#0d281e] text-white p-8 sm:p-12 shadow-xl border border-emerald-900/60">
        <div className="relative z-10 max-w-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-bold uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Visiting & Research Coordinates</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Connect with Park Mango
          </h1>
          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            Whether planning an educational tour of our fruiting canopies, submitting a horticultural research inquiry, or seeking botanical consultation, we welcome your message.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Coordinates & Information */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-white rounded-3xl p-8 border border-stone-200 shadow-sm space-y-6">
            <h2 className="font-serif text-2xl font-bold text-[#0f2e22]">
              Orchard Information
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                    Sanctuary Address
                  </div>
                  <div className="text-stone-600 mt-0.5 leading-relaxed">
                    {contact.address}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                    Visiting Hours
                  </div>
                  <div className="text-stone-600 mt-0.5 leading-relaxed">
                    {contact.visitingHours}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                    Telephone
                  </div>
                  <div className="text-stone-600 mt-0.5 leading-relaxed font-mono text-xs">
                    {contact.phone}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-stone-900 text-xs uppercase tracking-wider">
                    Electronic Mail
                  </div>
                  <div className="text-stone-600 mt-0.5 leading-relaxed font-mono text-xs">
                    {contact.email}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200/70 text-xs text-amber-900 space-y-1">
              <div className="font-bold flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-amber-700" />
                <span>Visitor Protocol</span>
              </div>
              <p className="leading-relaxed text-stone-600">
                To protect biological hygiene and bee colonies, all visits must be scheduled at least 48 hours in advance. Closed-toe orchard footwear is mandatory.
              </p>
            </div>
          </div>

          {/* Interactive Geographic Map Visualization */}
          <div className="bg-white rounded-3xl p-4 border border-stone-200 shadow-sm overflow-hidden space-y-3">
            <div className="relative rounded-2xl overflow-hidden aspect-16/9 bg-emerald-950 flex items-center justify-center group">
              <img
                src="https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?q=80&w=800"
                alt="Map terrain preview"
                className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-transparent to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                <div className="w-12 h-12 rounded-full bg-amber-400 text-[#0f2e22] flex items-center justify-center shadow-lg animate-bounce">
                  <MapPin className="w-6 h-6" />
                </div>
                <div className="font-serif font-bold text-white text-base mt-2 drop-shadow-sm">
                  Park Mango Living Sanctuary
                </div>
                <div className="text-xs text-amber-200 font-mono mt-0.5">
                  18°58&apos;42&quot;N, 73°14&apos;18&quot;E &bull; Elevation 140m
                </div>
              </div>
            </div>
            <p className="text-[11px] text-stone-500 text-center italic">
              Located within the subtropical arboriculture greenbelt with direct paved orchard access.
            </p>
          </div>
        </div>

        {/* Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-stone-200 shadow-sm space-y-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0f2e22]">
                Send an Orchard Inquiry
              </h2>
              <p className="text-stone-600 text-xs sm:text-sm mt-1 leading-relaxed">
                Fill out the form below for academic visits, botanical consultations, or general varietal questions.
              </p>
            </div>

            {formSubmitted ? (
              <div className="p-8 rounded-3xl bg-emerald-50 border border-emerald-200 text-center space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-14 h-14 rounded-2xl bg-emerald-700 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-xl font-bold text-emerald-950">
                  Inquiry Received
                </h3>
                <p className="text-xs text-emerald-800 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your message regarding &ldquo;{formData.inquiryType}&rdquo; has been dispatched to the Park Mango curatorial staff. We will reply within 2 business days.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      inquiryType: 'Orchard Guided Tour & Educational Walk',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-emerald-800 text-white text-xs font-bold hover:bg-emerald-900 transition-colors"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Dr. Arthur Green"
                      className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. arthur@university.edu"
                      className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      Telephone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                      Inquiry Category
                    </label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white cursor-pointer font-medium"
                    >
                      <option value="Orchard Guided Tour & Educational Walk">
                        Orchard Guided Tour & Educational Walk
                      </option>
                      <option value="Botanical / Horticultural Research Query">
                        Botanical / Horticultural Research Query
                      </option>
                      <option value="Varietal Identification Assistance">
                        Varietal Identification Assistance
                      </option>
                      <option value="Agricultural Media & Photography">
                        Agricultural Media & Photography
                      </option>
                      <option value="General Sanctuary Question">General Sanctuary Question</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-700 mb-1.5">
                    Your Message / Proposed Visit Details *
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Please include details about your group, area of botanical interest, or preferred visit dates..."
                    className="w-full px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white resize-y"
                  ></textarea>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-[#0f2e22] hover:bg-[#164433] text-white font-bold text-xs shadow-md shadow-emerald-950/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-amber-400" />
                    <span>Submit Orchard Inquiry</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
