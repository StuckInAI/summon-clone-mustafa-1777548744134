import { MessageSquare, Wand2, Rocket } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Describe your app',
    description:
      'Tell Summon what you want to build in plain English. Be as specific or as vague as you like — our AI understands context and intent.',
    code: '> Build a SaaS dashboard with user auth,\n  subscription billing via Stripe, and a\n  real-time analytics panel using Supabase.',
  },
  {
    number: '02',
    icon: Wand2,
    title: 'AI generates everything',
    description:
      'Summon creates your entire application — React components, API endpoints, database schema, auth flows, and deployment config — all in seconds.',
    code: '✓ Generated 47 files\n✓ Configured Supabase schema\n✓ Set up Stripe webhooks\n✓ Deployed to production\n⚡ Ready in 12 seconds',
  },
  {
    number: '03',
    icon: Rocket,
    title: 'Customize & deploy',
    description:
      'Tweak the code in our live editor, preview changes instantly, and deploy to your preferred hosting platform with one click.',
    code: '$ git push origin main\n> Deploying to Vercel...\n> Build succeeded in 23s\n> ✅ Live at https://myapp.vercel.app',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-darker/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">How it works</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            From idea to{' '}
            <span className="gradient-text">production</span>
            <br />in three steps
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            No more wrestling with configuration files. No more boilerplate. Just describe, generate, and ship.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-brand-purple/50 via-brand-pink/50 to-brand-purple/50" />

          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                {/* Step card */}
                <div className="p-6 rounded-2xl border border-brand-border card-bg hover:border-brand-purple/40 transition-all duration-300">
                  {/* Number & Icon */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-pink p-0.5">
                      <div className="w-full h-full bg-brand-card rounded-[14px] flex items-center justify-center">
                        <Icon className="w-6 h-6 text-brand-violet" />
                      </div>
                    </div>
                    <span className="text-4xl font-black text-brand-border">{step.number}</span>
                  </div>

                  <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">{step.description}</p>

                  {/* Code block */}
                  <div className="bg-brand-darker rounded-xl border border-brand-border p-4 font-mono text-xs text-green-400 whitespace-pre-line leading-relaxed">
                    {step.code}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
