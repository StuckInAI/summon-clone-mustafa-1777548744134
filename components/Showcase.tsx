const showcaseApps = [
  {
    title: 'SaaS Analytics Dashboard',
    description: 'Real-time metrics, user management, and Stripe billing',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    gradient: 'from-purple-600/20 to-blue-600/20',
    border: 'border-purple-500/20',
    accentColor: 'bg-purple-500',
  },
  {
    title: 'E-commerce Platform',
    description: 'Full product catalog, cart, payments, and order management',
    tags: ['Next.js', 'Stripe', 'PostgreSQL'],
    gradient: 'from-pink-600/20 to-rose-600/20',
    border: 'border-pink-500/20',
    accentColor: 'bg-pink-500',
  },
  {
    title: 'Project Management Tool',
    description: 'Kanban boards, team collaboration, and file attachments',
    tags: ['React', 'Supabase', 'Realtime'],
    gradient: 'from-green-600/20 to-teal-600/20',
    border: 'border-green-500/20',
    accentColor: 'bg-green-500',
  },
  {
    title: 'AI Content Generator',
    description: 'OpenAI-powered blog posts, SEO optimization, and publishing',
    tags: ['Next.js', 'OpenAI', 'Vercel'],
    gradient: 'from-yellow-600/20 to-orange-600/20',
    border: 'border-yellow-500/20',
    accentColor: 'bg-yellow-500',
  },
  {
    title: 'Real-time Chat App',
    description: 'Channels, DMs, file sharing, and push notifications',
    tags: ['React', 'Supabase', 'WebSockets'],
    gradient: 'from-blue-600/20 to-cyan-600/20',
    border: 'border-blue-500/20',
    accentColor: 'bg-blue-500',
  },
  {
    title: 'Job Board Platform',
    description: 'Listings, applications, employer dashboard, and payments',
    tags: ['Next.js', 'Supabase', 'Stripe'],
    gradient: 'from-indigo-600/20 to-violet-600/20',
    border: 'border-indigo-500/20',
    accentColor: 'bg-indigo-500',
  },
];

export default function Showcase() {
  return (
    <section id="showcase" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">Showcase</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Apps built with{' '}
            <span className="gradient-text">Summon</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            From simple landing pages to complex SaaS platforms — see what our community has built.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {showcaseApps.map((app) => (
            <div
              key={app.title}
              className={`group relative rounded-2xl border ${app.border} overflow-hidden card-bg hover:scale-[1.02] transition-all duration-300 cursor-pointer`}
            >
              {/* App preview area */}
              <div className={`h-40 bg-gradient-to-br ${app.gradient} relative overflow-hidden`}>
                {/* Mock UI elements */}
                <div className="absolute inset-0 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <div className={`w-3 h-3 rounded-full ${app.accentColor}`} />
                    <div className="h-2 w-20 bg-white/10 rounded" />
                  </div>
                  <div className="space-y-2">
                    <div className="h-2 w-full bg-white/10 rounded" />
                    <div className="h-2 w-4/5 bg-white/10 rounded" />
                    <div className="h-2 w-3/5 bg-white/10 rounded" />
                  </div>
                  <div className="absolute bottom-4 right-4 grid grid-cols-2 gap-1.5">
                    {[1,2,3,4].map((i) => (
                      <div key={i} className="w-10 h-8 bg-white/5 border border-white/10 rounded" />
                    ))}
                  </div>
                </div>
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-brand-purple/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-sm font-semibold border border-white/30 px-4 py-2 rounded-full backdrop-blur-sm">
                    View app →
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="text-white font-semibold text-base mb-1">{app.title}</h3>
                <p className="text-gray-500 text-sm mb-4">{app.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {app.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full bg-brand-border/60 text-gray-400 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-brand-violet hover:text-white border border-brand-purple/40 hover:border-brand-purple px-6 py-3 rounded-xl transition-all duration-200 text-sm font-semibold"
          >
            Explore all apps →
          </a>
        </div>
      </div>
    </section>
  );
}
