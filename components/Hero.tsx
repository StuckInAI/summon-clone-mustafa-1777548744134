'use client';

import { useState } from 'react';
import { ArrowRight, Sparkles, Play } from 'lucide-react';

const examplePrompts = [
  'Build a SaaS dashboard with Stripe subscriptions',
  'Create an e-commerce store with Supabase',
  'Make a real-time chat app with authentication',
  'Build a project management tool like Trello',
];

export default function Hero() {
  const [prompt, setPrompt] = useState('');
  const [activePrompt, setActivePrompt] = useState(0);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg grid-bg">
      {/* Decorative blobs */}
      <div className="absolute top-1/4 -left-64 w-96 h-96 bg-brand-purple/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-64 w-96 h-96 bg-brand-pink/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-brand-purple/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-8">
          <Sparkles className="w-3.5 h-3.5 text-brand-violet" />
          <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">AI-Powered Full-Stack Builder</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.05]">
          Build full-stack apps{' '}
          <br />
          <span className="gradient-text">with a single prompt</span>
        </h1>

        {/* Sub */}
        <p className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed">
          Summon generates complete, production-ready applications — frontend, backend, database, and auth — in seconds. No boilerplate. No fuss.
        </p>

        {/* Prompt Box */}
        <div className="max-w-2xl mx-auto mb-6">
          <div className="relative flex items-center bg-brand-card border border-brand-border rounded-2xl p-2 glow-card focus-within:border-brand-purple/50 transition-all duration-300">
            <Sparkles className="ml-3 w-5 h-5 text-brand-violet flex-shrink-0" />
            <input
              type="text"
              value={prompt}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrompt(e.target.value)}
              placeholder="Describe the app you want to build..."
              className="flex-1 bg-transparent text-white placeholder-gray-500 text-sm sm:text-base px-4 py-2.5 outline-none"
            />
            <button className="flex-shrink-0 bg-gradient-to-r from-brand-purple to-brand-violet hover:from-brand-violet hover:to-brand-pink text-white font-semibold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 flex items-center gap-2">
              Summon <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Example prompts */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
          {examplePrompts.map((p, i) => (
            <button
              key={i}
              onClick={() => { setPrompt(p); setActivePrompt(i); }}
              className={`text-xs px-3 py-1.5 rounded-full border transition-all duration-200 ${
                activePrompt === i && prompt === p
                  ? 'border-brand-purple/60 bg-brand-purple/10 text-brand-violet'
                  : 'border-brand-border text-gray-500 hover:border-brand-purple/40 hover:text-gray-300'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* Hero Visual */}
        <div className="relative max-w-4xl mx-auto">
          <div className="rounded-2xl border border-brand-border bg-brand-card overflow-hidden glow-card">
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-brand-border bg-brand-darker">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-brand-border/60 rounded-md px-4 py-1 text-xs text-gray-500 font-mono">
                  summon.dev/workspace
                </div>
              </div>
              <button className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-white transition-colors">
                <Play className="w-3 h-3" /> Preview
              </button>
            </div>

            {/* IDE Layout */}
            <div className="grid grid-cols-12 min-h-[380px] text-left">
              {/* File tree */}
              <div className="col-span-2 border-r border-brand-border p-3 text-xs font-mono text-gray-600 space-y-1.5 hidden sm:block">
                <div className="text-gray-400 font-semibold mb-2">FILES</div>
                {['app/', 'components/', 'api/', 'lib/', '.env', 'package.json'].map((f) => (
                  <div key={f} className="truncate hover:text-gray-300 cursor-pointer transition-colors pl-2">{f}</div>
                ))}
              </div>

              {/* Code panel */}
              <div className="col-span-12 sm:col-span-7 p-4 font-mono text-xs leading-relaxed overflow-hidden">
                <div className="space-y-1">
                  <div><span className="text-purple-400">import</span> <span className="text-blue-300">&#123; createClient &#125;</span> <span className="text-purple-400">from</span> <span className="text-green-400">'@supabase/supabase-js'</span></div>
                  <div className="h-3" />
                  <div><span className="text-purple-400">export default function</span> <span className="text-yellow-300">Dashboard</span><span className="text-white">()</span> <span className="text-white">&#123;</span></div>
                  <div className="pl-4"><span className="text-purple-400">const</span> <span className="text-blue-300">[data, setData]</span> <span className="text-white">= useState([])</span></div>
                  <div className="h-3" />
                  <div className="pl-4"><span className="text-purple-400">useEffect</span><span className="text-white">(</span><span className="text-purple-400">async</span> <span className="text-white">() =&gt; &#123;</span></div>
                  <div className="pl-8"><span className="text-purple-400">const</span> <span className="text-blue-300">&#123; data &#125;</span> <span className="text-white">= await supabase</span></div>
                  <div className="pl-10 text-gray-400">.from(<span className="text-green-400">'products'</span>)</div>
                  <div className="pl-10 text-gray-400">.select(<span className="text-green-400">'*'</span>)</div>
                  <div className="pl-8"><span className="text-blue-300">setData</span>(data ?? [])</div>
                  <div className="pl-4"><span className="text-white">&#125;, [])</span></div>
                  <div className="h-3" />
                  <div className="pl-4"><span className="text-purple-400">return</span> <span className="text-white">(</span></div>
                  <div className="pl-8 text-blue-300">&lt;div className=<span className="text-green-400">"dashboard"</span>&gt;</div>
                  <div className="pl-10 text-gray-400">&lt;h1&gt;Products&lt;/h1&gt;</div>
                  <div className="pl-8 text-blue-300">&lt;/div&gt;</div>
                  <div className="pl-4"><span className="text-white">)</span></div>
                  <div><span className="text-white">&#125;</span></div>
                </div>
                {/* Cursor */}
                <div className="inline-block w-2 h-4 bg-brand-violet mt-1 animate-pulse" />
              </div>

              {/* Preview panel */}
              <div className="hidden sm:flex col-span-3 border-l border-brand-border flex-col">
                <div className="text-xs text-gray-500 px-3 py-2 border-b border-brand-border font-mono">Preview</div>
                <div className="flex-1 bg-gradient-to-br from-brand-darker to-brand-dark p-3 space-y-2">
                  <div className="h-6 w-24 bg-brand-purple/30 rounded" />
                  <div className="space-y-1.5">
                    {[0.8, 0.6, 0.9, 0.7].map((w, i) => (
                      <div key={i} className="h-3 bg-brand-border rounded" style={{ width: `${w * 100}%` }} />
                    ))}
                  </div>
                  <div className="mt-4 grid grid-cols-2 gap-1.5">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="h-12 bg-brand-purple/10 border border-brand-purple/20 rounded-lg" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Glow under card */}
          <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 bg-brand-purple/20 blur-3xl rounded-full" />
        </div>
      </div>
    </section>
  );
}
