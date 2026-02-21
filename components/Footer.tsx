"use client";

export default function Footer() {
  return (
    <footer className="border-t border-dark-600 mt-8">
      <div className="max-w-3xl mx-auto px-4 py-12">
        {/* Coffee line */}
        <p className="text-center text-gray-600 text-sm mb-10">
          If this helped you get more matches, support the project{" "}
          <a
            href="https://buymeacoffee.com/YOURNAME"
            target="_blank"
            rel="noopener noreferrer"
            className="text-yellow-500 hover:text-yellow-400 transition-colors"
          >
            ☕
          </a>
        </p>

        {/* Setup Instructions */}
        <div className="glass-card p-6 sm:p-8 space-y-8">
          <div>
            <h3 className="font-display text-3xl text-white mb-2">SETUP INSTRUCTIONS</h3>
            <p className="text-gray-500 text-sm">Deploy your own instance of ProfileMax AI</p>
          </div>

          {/* Step 1 */}
          <div>
            <h4 className="text-xs font-bold text-brand-red uppercase tracking-widest mb-3">
              1 · Install Dependencies
            </h4>
            <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm">
              <div className="text-gray-500 mb-1"># Clone and install</div>
              <div className="text-green-400">git clone https://github.com/yourusername/profilemax-ai</div>
              <div className="text-green-400">cd profilemax-ai</div>
              <div className="text-green-400">npm install</div>
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <h4 className="text-xs font-bold text-brand-orange uppercase tracking-widest mb-3">
              2 · Set Environment Variables
            </h4>
            <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm">
              <div className="text-gray-500 mb-1"># Create .env.local in project root</div>
              <div className="text-yellow-400">ANTHROPIC_API_KEY=sk-ant-api03-...</div>
            </div>
            <p className="text-xs text-gray-600 mt-2">
              Get your API key at{" "}
              <a href="https://console.anthropic.com" target="_blank" rel="noopener noreferrer" className="text-brand-red hover:underline">
                console.anthropic.com
              </a>
            </p>
          </div>

          {/* Step 3 */}
          <div>
            <h4 className="text-xs font-bold text-brand-gold uppercase tracking-widest mb-3">
              3 · Run Locally
            </h4>
            <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm">
              <div className="text-green-400">npm run dev</div>
              <div className="text-gray-500 mt-1"># Open http://localhost:3000</div>
            </div>
          </div>

          {/* Step 4 */}
          <div>
            <h4 className="text-xs font-bold text-purple-400 uppercase tracking-widest mb-3">
              4 · Deploy to Vercel
            </h4>
            <div className="bg-dark-950 rounded-xl p-4 font-mono text-sm">
              <div className="text-gray-500 mb-1"># Option A: Vercel CLI</div>
              <div className="text-green-400">npm i -g vercel</div>
              <div className="text-green-400">vercel --prod</div>
              <div className="text-gray-500 mt-3 mb-1"># Option B: GitHub → vercel.com → Import Repo</div>
              <div className="text-blue-400"># Add ANTHROPIC_API_KEY in Vercel Environment Variables</div>
            </div>
          </div>

          {/* .env format */}
          <div className="bg-dark-900 rounded-xl p-4 border border-dark-500">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">.env.local Format</p>
            <div className="font-mono text-sm">
              <div className="text-gray-500"># Required</div>
              <div className="text-yellow-400">ANTHROPIC_API_KEY=your_key_here</div>
            </div>
          </div>

          {/* Tech stack */}
          <div className="border-t border-dark-600 pt-6">
            <p className="text-xs text-gray-600 font-semibold uppercase tracking-widest mb-3">Built With</p>
            <div className="flex flex-wrap gap-2">
              {["Next.js 14 App Router", "Tailwind CSS", "TypeScript", "Anthropic Claude API", "Vercel"].map((tech) => (
                <span key={tech} className="px-3 py-1 rounded-full bg-dark-700 border border-dark-500 text-xs text-gray-400">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 text-center text-xs text-gray-700">
          <p>ProfileMax AI · Made with ❤️ to help people connect</p>
        </div>
      </div>
    </footer>
  );
}
