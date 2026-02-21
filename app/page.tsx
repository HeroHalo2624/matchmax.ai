"use client";

import { useState, useRef } from "react";
import HeroSection from "@/components/HeroSection";
import InputForm from "@/components/InputForm";
import ResultsSection from "@/components/ResultsSection";
import BuyMeCoffeeButton from "@/components/BuyMeCoffeeButton";
import Footer from "@/components/Footer";

export type FormData = {
  name: string;
  age: string;
  city: string;
  height: string;
  job: string;
  hobbies: string;
  personality: string;
  lookingFor: string;
  currentBio: string;
  appType: string;
  tone: string;
};

export type GeneratedProfile = {
  bios: { short: string; medium: string; bold: string };
  openers: string[];
  hingePrompts: { prompt: string; answer: string }[];
  tips: string[];
};

export default function Home() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    age: "",
    city: "",
    height: "",
    job: "",
    hobbies: "",
    personality: "",
    lookingFor: "",
    currentBio: "",
    appType: "Hinge",
    tone: "Confident",
  });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<GeneratedProfile | null>(null);
  const [error, setError] = useState<string | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate profile");
      }

      setResults(data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen relative overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full bg-brand-red/8 blur-[120px]" />
        <div className="absolute top-1/3 left-0 w-[400px] h-[400px] rounded-full bg-purple-900/10 blur-[100px]" />
        <div className="absolute bottom-1/4 right-0 w-[300px] h-[300px] rounded-full bg-brand-orange/6 blur-[80px]" />
      </div>

      {/* Buy Me a Coffee - fixed top right */}
      <BuyMeCoffeeButton />

      <div className="relative z-10">
        <HeroSection onCTAClick={scrollToForm} />

        <div ref={formRef} className="max-w-3xl mx-auto px-4 pb-8">
          <InputForm
            formData={formData}
            onChange={setFormData}
            onSubmit={handleSubmit}
            loading={loading}
          />
        </div>

        {error && (
          <div className="max-w-3xl mx-auto px-4 mb-8">
            <div className="glass-card border border-red-500/30 p-4 text-red-400 text-sm flex items-start gap-3">
              <span className="text-xl">⚠️</span>
              <div>
                <p className="font-semibold mb-1">Error</p>
                <p>{error}</p>
              </div>
            </div>
          </div>
        )}

        {results && (
          <div ref={resultsRef} className="max-w-3xl mx-auto px-4 pb-16">
            <ResultsSection results={results} appType={formData.appType} />
          </div>
        )}

        <Footer />
      </div>
    </main>
  );
}
