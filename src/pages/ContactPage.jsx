import React, { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    campus: 'Christ University',
    queryType: 'Order Support',
    message: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        campus: 'Christ University',
        queryType: 'Order Support',
        message: ''
      });
    }, 4000);
  };

  return (
    <div className="flex flex-col w-full pb-24 md:pb-16 max-w-4xl mx-auto px-margin pt-4">
      <div className="text-center max-w-xl mx-auto mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-primary-container bg-primary-fixed/40 px-3 py-1 rounded-full">
          Get in Touch
        </span>
        <h1 className="font-headline-lg-mobile md:font-headline-lg text-2xl md:text-3xl font-extrabold text-on-surface mt-2">
          We're Here to Help You Eat Better
        </h1>
        <p className="text-xs md:text-sm text-on-surface-variant mt-1.5">
          Have questions about diet macros, campus hostel bulk delivery, or your active order? Reach out anytime.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Fast Contacts */}
        <div className="flex flex-col gap-3">
          {/* WhatsApp Direct */}
          <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container shadow-sm flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-primary-container">
              <span className="material-symbols-outlined text-[24px]">chat</span>
              <h3 className="font-bold text-sm text-on-surface">WhatsApp Nutritionist</h3>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Direct chat with on-duty nutritionists for macro advice & calorie splits.
            </p>
            <a 
              href="https://wa.me/919845012345?text=Hi%20HealthyBite,%20I%20need%20help%20with%20my%20diet"
              target="_blank"
              rel="noreferrer"
              className="mt-1 px-3 py-2 rounded-xl bg-primary-container text-on-primary text-xs font-bold text-center hover:bg-primary transition-all flex items-center justify-center gap-1"
            >
              <span className="material-symbols-outlined text-[15px]">send</span>
              <span>Open WhatsApp Chat</span>
            </a>
          </div>

          {/* Cloud Kitchen Location */}
          <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container shadow-sm flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-primary-container">
              <span className="material-symbols-outlined text-[24px]">location_on</span>
              <h3 className="font-bold text-sm text-on-surface">Campus Hub Kitchen</h3>
            </div>
            <p className="text-xs text-on-surface-variant">
              GreenRoot Healthy Kitchens<br />
              12, 80 Feet Road, 4th Block Koramangala<br />
              Bengaluru, Karnataka 560034
            </p>
            <span className="text-[11px] text-outline mt-1 font-semibold">
              Serving: Koramangala, BTM, Christ Main, PES EC
            </span>
          </div>

          {/* Operating Hours */}
          <div className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container shadow-sm flex flex-col gap-2">
            <div className="flex items-center gap-2.5 text-primary-container">
              <span className="material-symbols-outlined text-[24px]">schedule</span>
              <h3 className="font-bold text-sm text-on-surface">Kitchen Timings</h3>
            </div>
            <p className="text-xs text-on-surface-variant">
              Breakfast: 8:00 AM – 11:30 AM<br />
              Lunch: 12:00 PM – 3:30 PM<br />
              Evening Snacks: 4:30 PM – 7:00 PM<br />
              Healthy Dinner: 7:30 PM – 11:00 PM
            </p>
          </div>
        </div>

        {/* Right Column: Interactive Form */}
        <div className="md:col-span-2">
          <div className="bg-surface-container-lowest p-6 rounded-3xl border border-surface-container shadow-sm">
            <h2 className="font-title-md text-base font-bold text-on-surface mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary-container text-[20px]">mail</span>
              Send Us a Message
            </h2>

            {submitted ? (
              <div className="p-8 text-center bg-primary-fixed/30 rounded-2xl border border-primary-container animate-in fade-in">
                <span className="material-symbols-outlined text-4xl text-primary-container mb-2">check_circle</span>
                <h3 className="font-bold text-base text-on-surface">Message Received!</h3>
                <p className="text-xs text-on-surface-variant mt-1">
                  Thank you! Our campus student coordinator will respond within 30 minutes via WhatsApp or Email.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-on-surface block mb-1">Your Name *</label>
                    <input 
                      required
                      className="w-full px-3.5 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                      placeholder="e.g. Ananya Sharma"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-on-surface block mb-1">Mobile / WhatsApp *</label>
                    <input 
                      required
                      type="tel"
                      className="w-full px-3.5 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-on-surface block mb-1">Campus / University</label>
                    <select 
                      className="w-full px-3.5 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                      value={formData.campus}
                      onChange={e => setFormData({ ...formData, campus: e.target.value })}
                    >
                      <option value="Christ University">Christ University (Main Campus)</option>
                      <option value="PES University">PES University (RR Campus)</option>
                      <option value="St. Joseph's University">St. Joseph's University</option>
                      <option value="Jain University">Jain University (CMS / JC Road)</option>
                      <option value="Corporate Tech Park">Koramangala Tech Park / WeWork</option>
                      <option value="Other">Other Campus / Hostel</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs font-bold text-on-surface block mb-1">Subject</label>
                    <select 
                      className="w-full px-3.5 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                      value={formData.queryType}
                      onChange={e => setFormData({ ...formData, queryType: e.target.value })}
                    >
                      <option value="Order Support">Active Order Support</option>
                      <option value="Diet Advice">Free Nutritionist Diet Advice</option>
                      <option value="Campus Pass">Campus Weekly Meal Pass Query</option>
                      <option value="Hostel Bulk">Hostel Group / Event Bulk Catering</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-on-surface block mb-1">Your Message *</label>
                  <textarea 
                    required
                    rows="4"
                    className="w-full px-3.5 py-2.5 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container"
                    placeholder="Tell us what you need help with..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 rounded-full bg-primary-container text-on-primary font-bold text-xs shadow-md hover:bg-primary transition-all active:scale-98"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
