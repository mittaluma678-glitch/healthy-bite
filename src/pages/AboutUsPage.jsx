import React from 'react';

export default function AboutUsPage({ navigate }) {
  const VALUES = [
    {
      icon: "spa",
      title: "100% Wholesome Ingredients",
      desc: "Our aim: millets, pulses, paneer and fresh vegetables, with minimal palm oil, refined flour (maida) and preservatives."
    },
    {
      icon: "nutrition",
      title: "Macro Transparency",
      desc: "Every meal card shows approximate calorie and protein values to support informed food choices."
    },
    {
      icon: "school",
      title: "Built for Student Budgets",
      desc: "A proposed student saver pass starting at ₹99/day to keep healthy meals affordable."
    },
    {
      icon: "bolt",
      title: "Campus Delivery",
      desc: "Proposed delivery to hostels, campuses and offices in Panipat."
    }
  ];

  const MILESTONES = [
    { number: "12", label: "Healthy Meal Options" },
    { number: "₹99", label: "Proposed Daily Student Pass" },
    { number: "Panipat", label: "Proposed Service Area" },
    { number: "Veg", label: "Focus on Plant & Dairy Foods" }
  ];

  return (
    <div className="flex flex-col w-full pb-24 md:pb-16 max-w-5xl mx-auto px-margin pt-4">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-surface-container-lowest via-surface-container-low to-surface-container rounded-3xl p-6 md:p-12 shadow-sm border border-surface-container mb-8">
        <div className="inline-flex items-center gap-1.5 bg-primary-fixed text-on-primary-fixed px-3 py-1 rounded-full text-xs font-bold mb-3 shadow-sm">
          <span>🌱 OUR MANIFESTO</span>
        </div>
        <h1 className="font-headline-xl-mobile md:font-headline-xl text-3xl md:text-5xl text-on-surface font-extrabold tracking-tight leading-tight max-w-2xl">
          Fueling ambitious minds with <span className="text-primary-container">honest nutrition</span>.
        </h1>
        <p className="font-body-md text-sm md:text-base text-on-surface-variant mt-4 max-w-2xl leading-relaxed">
          HealthyBite is a student project by Uma Mittal (B.Sc. Nutrition and Dietetics), proposed for students and office workers in Panipat. It aims to offer calorie-conscious alternatives to oily snacks and processed fast food.
        </p>

        <div className="flex flex-wrap gap-3 mt-6">
          <button 
            onClick={() => navigate('marketplace')}
            className="px-6 py-3 rounded-full bg-primary-container text-on-primary font-bold text-sm shadow-md hover:bg-primary transition-all active:scale-95 flex items-center gap-2"
          >
            <span>Explore Clean Menu</span>
            <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
          </button>
          <button 
            onClick={() => navigate('contact')}
            className="px-5 py-3 rounded-full bg-surface-container-lowest text-on-surface font-semibold text-sm border border-surface-container hover:bg-surface-container transition-all"
          >
            Partner With Your Campus
          </button>
        </div>
      </div>

      {/* Metrics Counter Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
        {MILESTONES.map((m, idx) => (
          <div key={idx} className="bg-surface-container-lowest p-4 rounded-2xl border border-surface-container text-center shadow-sm">
            <span className="font-headline-lg-mobile md:font-headline-md text-2xl md:text-3xl font-extrabold text-primary-container block">
              {m.number}
            </span>
            <span className="text-xs text-on-surface-variant mt-1 block font-medium">
              {m.label}
            </span>
          </div>
        ))}
      </div>

      {/* Core Values */}
      <div className="mb-10">
        <div className="text-center max-w-xl mx-auto mb-6">
          <h2 className="font-title-md md:font-headline-md text-xl md:text-2xl font-bold text-on-surface">
            The HealthyBite Standard
          </h2>
          <p className="text-xs md:text-sm text-on-surface-variant mt-1">
            How we ensure every single bite energizes your body and respects your pocket.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VALUES.map((val, idx) => (
            <div key={idx} className="bg-surface-container-lowest p-5 rounded-2xl border border-surface-container shadow-sm flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary-container/15 text-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px]">{val.icon}</span>
              </div>
              <div>
                <h3 className="font-title-sm text-base font-bold text-on-surface">{val.title}</h3>
                <p className="text-xs md:text-sm text-on-surface-variant mt-1 leading-relaxed">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Food Safety Plan */}
      <div className="bg-surface-container-high rounded-3xl p-6 md:p-8 border border-surface-container shadow-sm mb-6">
        <h3 className="font-title-md md:font-headline-md text-xl font-extrabold text-on-surface">Food safety plan</h3>
        <p className="text-xs md:text-sm text-on-surface-variant mt-2 leading-relaxed">
          Before launch, partner kitchens would need FSSAI registration or licence and regular hygiene checks.
        </p>
      </div>
    </div>
  );
}
