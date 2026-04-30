const integrations = [
  { name: 'Supabase', desc: 'Database & Auth', emoji: '🟢', color: 'from-green-500/10 to-emerald-500/10', border: 'border-green-500/20' },
  { name: 'Stripe', desc: 'Payments', emoji: '💳', color: 'from-blue-500/10 to-indigo-500/10', border: 'border-blue-500/20' },
  { name: 'Vercel', desc: 'Deployment', emoji: '▲', color: 'from-gray-500/10 to-zinc-500/10', border: 'border-gray-500/20' },
  { name: 'OpenAI', desc: 'AI & LLMs', emoji: '🤖', color: 'from-teal-500/10 to-cyan-500/10', border: 'border-teal-500/20' },
  { name: 'GitHub', desc: 'Version Control', emoji: '🐙', color: 'from-purple-500/10 to-violet-500/10', border: 'border-purple-500/20' },
  { name: 'Resend', desc: 'Email', emoji: '✉️', color: 'from-orange-500/10 to-amber-500/10', border: 'border-orange-500/20' },
  { name: 'Cloudinary', desc: 'Media', emoji: '🖼️', color: 'from-sky-500/10 to-blue-500/10', border: 'border-sky-500/20' },
  { name: 'Tailwind', desc: 'Styling', emoji: '🎨', color: 'from-cyan-500/10 to-teal-500/10', border: 'border-cyan-500/20' },
  { name: 'Prisma', desc: 'ORM', emoji: '🔷', color: 'from-indigo-500/10 to-blue-500/10', border: 'border-indigo-500/20' },
  { name: 'TypeScript', desc: 'Type Safety', emoji: '📘', color: 'from-blue-500/10 to-sky-500/10', border: 'border-blue-500/20' },
  { name: 'Sentry', desc: 'Error Tracking', emoji: '🔍', color: 'from-red-500/10 to-rose-500/10', border: 'border-red-500/20' },
  { name: 'Posthog', desc: 'Analytics', emoji: '📊', color: 'from-yellow-500/10 to-orange-500/10', border: 'border-yellow-500/20' },
];

export default function Integrations() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-darker/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">Integrations</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Connects with your{' '}
            <span className="gradient-text">favorite tools</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Summon integrates seamlessly with the tools you already know and love.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {integrations.map((item) => (
            <div
              key={item.name}
              className={`group p-4 rounded-xl border ${item.border} bg-gradient-to-br ${item.color} hover:scale-105 transition-all duration-200 cursor-default text-center`}
            >
              <div className="text-2xl mb-2">{item.emoji}</div>
              <div className="text-white font-semibold text-sm">{item.name}</div>
              <div className="text-gray-500 text-xs mt-0.5">{item.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
