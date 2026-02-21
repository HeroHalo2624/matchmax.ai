"use client";

export default function BuyMeCoffeeButton() {
  return (
    <a
      href="https://buymeacoffee.com/YOURNAME"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFDD00] text-[#000000] font-bold text-sm shadow-lg shadow-yellow-500/20 hover:bg-yellow-300 hover:scale-105 transition-all duration-200"
      title="Buy Me a Coffee"
    >
      <span>☕</span>
      <span className="hidden sm:inline">Support</span>
    </a>
  );
}
