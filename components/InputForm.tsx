"use client";

import { FormData } from "@/app/page";

interface InputFormProps {
  formData: FormData;
  onChange: (data: FormData) => void;
  onSubmit: (e: React.FormEvent) => void;
  loading: boolean;
}

const APP_TYPES = ["Tinder", "Hinge", "Bumble", "Other"];
const TONES = ["Confident", "Funny", "Mysterious", "Classy", "Playful"];

const TONE_DESCRIPTIONS: Record<string, string> = {
  Confident: "Strong, self-assured, alpha energy",
  Funny: "Witty, charming, makes her smile",
  Mysterious: "Intriguing, leaves her wanting more",
  Classy: "Sophisticated, refined, premium feel",
  Playful: "Fun, flirty, youthful energy",
};

export default function InputForm({ formData, onChange, onSubmit, loading }: InputFormProps) {
  const update = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => onChange({ ...formData, [field]: e.target.value });

  return (
    <div className="glass-card-bright p-6 sm:p-8">
      {/* Section header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="h-px flex-1 bg-gradient-to-r from-brand-red/50 to-transparent" />
          <span className="text-xs font-semibold text-brand-red uppercase tracking-widest">Step 1</span>
          <div className="h-px flex-1 bg-gradient-to-l from-brand-red/50 to-transparent" />
        </div>
        <h2 className="text-2xl font-semibold text-white text-center">Your Profile Info</h2>
        <p className="text-gray-500 text-sm text-center mt-1">More detail = better results. Be honest.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-6">
        {/* Row 1: Name + Age */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Name <span className="text-gray-600 normal-case font-normal">(optional)</span></label>
            <input className="input-field" type="text" placeholder="Alex" value={formData.name} onChange={update("name")} />
          </div>
          <div>
            <label className="label">Age <span className="text-brand-red">*</span></label>
            <input className="input-field" type="number" placeholder="27" min="18" max="99" required value={formData.age} onChange={update("age")} />
          </div>
        </div>

        {/* Row 2: City + Height */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">City <span className="text-brand-red">*</span></label>
            <input className="input-field" type="text" placeholder="New York" required value={formData.city} onChange={update("city")} />
          </div>
          <div>
            <label className="label">Height</label>
            <input className="input-field" type="text" placeholder='6\'1"' value={formData.height} onChange={update("height")} />
          </div>
        </div>

        {/* Job */}
        <div>
          <label className="label">Job / What You Do <span className="text-brand-red">*</span></label>
          <input className="input-field" type="text" placeholder="Software engineer at a startup" required value={formData.job} onChange={update("job")} />
        </div>

        {/* Hobbies */}
        <div>
          <label className="label">Hobbies & Interests <span className="text-brand-red">*</span></label>
          <textarea
            className="textarea-field"
            placeholder="Rock climbing, cooking Italian food, photography, weekend hikes, live music..."
            required
            value={formData.hobbies}
            onChange={update("hobbies")}
            rows={3}
          />
        </div>

        {/* Personality */}
        <div>
          <label className="label">Personality Traits</label>
          <textarea
            className="textarea-field"
            placeholder="Laid-back but driven, sarcastic humor, deep conversations, spontaneous travel..."
            value={formData.personality}
            onChange={update("personality")}
            rows={3}
          />
        </div>

        {/* Looking for */}
        <div>
          <label className="label">What You&apos;re Looking For</label>
          <textarea
            className="textarea-field"
            placeholder="Something real, someone to explore the city with, a relationship with someone curious about the world..."
            value={formData.lookingFor}
            onChange={update("lookingFor")}
            rows={3}
          />
        </div>

        {/* Current bio */}
        <div>
          <label className="label">Current Bio <span className="text-gray-600 normal-case font-normal">(optional — we'll improve it)</span></label>
          <textarea
            className="textarea-field"
            placeholder="Paste your current bio here if you have one..."
            value={formData.currentBio}
            onChange={update("currentBio")}
            rows={3}
          />
        </div>

        {/* App type */}
        <div>
          <label className="label">Dating App <span className="text-brand-red">*</span></label>
          <div className="grid grid-cols-4 gap-2">
            {APP_TYPES.map((app) => (
              <button
                key={app}
                type="button"
                onClick={() => onChange({ ...formData, appType: app })}
                className={`py-2.5 px-3 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                  formData.appType === app
                    ? "bg-brand-red border-brand-red text-white shadow-lg shadow-brand-red/20"
                    : "bg-dark-800 border-dark-500 text-gray-400 hover:border-gray-500"
                }`}
              >
                {app}
              </button>
            ))}
          </div>
        </div>

        {/* Tone selector */}
        <div>
          <label className="label">Tone & Vibe <span className="text-brand-red">*</span></label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {TONES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ ...formData, tone: t })}
                className={`py-3 px-4 rounded-xl text-left transition-all duration-200 border ${
                  formData.tone === t
                    ? "bg-dark-700 border-brand-orange/60 text-white shadow-lg shadow-brand-orange/10"
                    : "bg-dark-800 border-dark-500 text-gray-400 hover:border-gray-500"
                }`}
              >
                <div className="font-semibold text-sm">{t}</div>
                <div className="text-xs text-gray-500 mt-0.5">{TONE_DESCRIPTIONS[t]}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-base py-5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:transform-none"
          >
            {loading ? (
              <>
                <span>Crafting your profile</span>
                <div className="loading-dots flex gap-1">
                  <span /><span /><span />
                </div>
              </>
            ) : (
              <>
                <span>Generate My Profile</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </>
            )}
          </button>
          {loading && (
            <p className="text-center text-xs text-gray-600 mt-3 animate-pulse">
              AI is studying attraction psychology... ~10 seconds
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
