import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function SignupPage({ navigate }) {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    campus: 'Christ University Main Campus',
    dietPreference: 'High-Protein Vegetarian'
  });

  const handleSignup = (e) => {
    e.preventDefault();
    signup(formData);
    navigate('home');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] px-margin py-8 max-w-md mx-auto w-full">
      <div className="w-full bg-surface-container-lowest p-6 md:p-8 rounded-3xl border border-surface-container shadow-xl">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-primary-container text-on-primary flex items-center justify-center font-bold text-2xl mx-auto shadow-sm mb-3">
            🥗
          </div>
          <h1 className="font-headline-lg-mobile text-xl md:text-2xl font-extrabold text-on-surface">
            Join HealthyBite
          </h1>
          <p className="font-body-sm text-xs text-on-surface-variant mt-1">
            Unlock 100 Welcome Points & student-only lunch discounts
          </p>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-3">
          <div>
            <label className="text-xs font-bold text-on-surface block mb-1">Full Name *</label>
            <input 
              required
              className="w-full px-3 py-2 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
              placeholder="e.g. Rohan Varma"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="text-xs font-bold text-on-surface block mb-1">Campus / College *</label>
            <input 
              required
              className="w-full px-3 py-2 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
              placeholder="e.g. PES University, Christ, Jain"
              value={formData.campus}
              onChange={e => setFormData({ ...formData, campus: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="text-xs font-bold text-on-surface block mb-1">Mobile No *</label>
              <input 
                required
                type="tel"
                className="w-full px-3 py-2 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
                placeholder="+91 98450 12345"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
            <div>
              <label className="text-xs font-bold text-on-surface block mb-1">Email ID *</label>
              <input 
                required
                type="email"
                className="w-full px-3 py-2 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
                placeholder="name@college.edu"
                value={formData.email}
                onChange={e => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-on-surface block mb-1">Primary Dietary Goal</label>
            <select 
              className="w-full px-3 py-2 bg-surface-container-low text-xs rounded-xl border border-surface-container focus:outline-none focus:ring-1 focus:ring-primary-container text-on-surface"
              value={formData.dietPreference}
              onChange={e => setFormData({ ...formData, dietPreference: e.target.value })}
            >
              <option value="High-Protein Vegetarian">High-Protein Vegetarian (20g+ target)</option>
              <option value="100% Vegan">100% Plant-Based Vegan</option>
              <option value="Gluten-Free & Low GI">Gluten-Free & Low Glycemic</option>
              <option value="Calorie Conscious">Calorie Conscious (&lt;350 kcal)</option>
            </select>
          </div>

          <button 
            type="submit"
            className="w-full py-3 rounded-full bg-primary-container text-on-primary font-bold text-xs shadow-md hover:bg-primary transition-all active:scale-98 mt-2"
          >
            Create Account & Get 100 Points
          </button>
        </form>

        <div className="text-center mt-4 pt-3 border-t border-surface-container text-xs text-on-surface-variant">
          <span>Already have an account? </span>
          <button 
            onClick={() => navigate('login')}
            className="text-primary-container font-bold hover:underline"
          >
            Log In here
          </button>
        </div>
      </div>
    </div>
  );
}
