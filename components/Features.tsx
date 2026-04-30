import {
  Zap,
  Database,
  Shield,
  Code2,
  Globe,
  GitBranch,
  Layers,
  Terminal,
} from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'AI-Powered Generation',
    description:
      'Describe your app in plain English. Our AI generates complete, production-ready code — components, API routes, database schemas, and more.',
    color: 'from-yellow-500 to-orange-500',
    glow: 'rgba(234,179,8,0.15)',
  },
  {
    icon: Database,
    title: 'Supabase Integration',
    description:
      'Every app comes with a fully configured Supabase backend — auth, real-time database, storage, and edge functions out of the box.',
    color: 'from-green-500 to-emerald-500',
    glow: 'rgba(34,197,94,0.15)',
  },
  {
    icon: Shield,
    title: 'Auth & Security',
    description:
      'Row-level security, JWT authentication, OAuth providers, and role-based access control — all configured and secure by default.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'rgba(59,130,246,0.15)',
  },
  {
    icon: Code2,
    title: 'Live Code Editor',
    description:
      'Edit your generated code directly in the browser with a full-featured IDE. See changes reflect in real-time in the live preview panel.',
    color: 'from-purple-500 to-violet-500',
    glow: 'rgba(124,58,237,0.15)',
  },
  {
    icon: Globe,
    title: 'One-Click Deploy',
    description:
      'Deploy to production in seconds. Connect to Vercel, Netlify, or any hosting provider with automatic CI/CD pipeline setup.',
    color: 'from-pink-500 to-rose-500',
    glow: 'rgba(236,72,153,0.15)',
  },
  {
    icon: GitBranch,
    title: 'Git Integration',
    description:
      'Every project is backed by a Git repository. Push to GitHub, create branches, and collaborate with your team seamlessly.',
    color: 'from-orange-500 to-amber-500',
    glow: 'rgba(249,115,22,0.15)',
  },
  {
    icon: Layers,
    title: 'Full-Stack by Default',
    description:
      'Frontend, backend, database, and infrastructure — all generated together and perfectly integrated from day one.',
    color: 'from-teal-500 to-cyan-500',
    glow: 'rgba(20,184,166,0.15)',
  },
  {
    icon: Terminal,
    title: 'Built-in Terminal',
    description:
      'Run commands, install packages, and manage your project from a built-in terminal without ever leaving the browser.',
    color: 'from-indigo-500 to-purple-500',
    glow: 'rgba(99,102,241,0.15)',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-darker/0 via-brand-darker/50 to-brand-darker/0 pointer-events-none" />
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">Everything you need</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Ship faster than ever{' '}
            <span className="gradient-text">before</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Stop wasting time on configuration and boilerplate. Summon handles the setup so you can focus on what matters — building your product.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group relative p-6 rounded-2xl border border-brand-border card-bg hover:border-brand-purple/40 transition-all duration-300 cursor-default overflow-hidden"
              >
                {/* Background glow on hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                  style={{ background: `radial-gradient(circle at 50% 0%, ${feature.glow}, transparent 70%)` }}
                />

                {/* Icon */}
                <div className={`relative w-10 h-10 rounded-xl bg-gradient-to-br ${feature.color} p-0.5 mb-4`}>
                  <div className="w-full h-full bg-brand-card rounded-[10px] flex items-center justify-center">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                </div>

                {/* Content */}
                <h3 className="relative text-white font-semibold text-base mb-2">{feature.title}</h3>
                <p className="relative text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
