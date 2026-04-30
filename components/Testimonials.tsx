const testimonials = [
  {
    quote:
      "Summon turned a week-long setup into a 10-minute demo. I shipped my SaaS MVP in a single afternoon. Absolutely mind-blowing.",
    author: 'Alex Chen',
    role: 'Founder, LaunchKit',
    avatar: 'AC',
    avatarColor: 'from-purple-500 to-violet-500',
  },
  {
    quote:
      "I've tried every AI coding tool out there. Summon is the only one that actually generates production-ready code. The Supabase integration is seamless.",
    author: 'Sarah Miller',
    role: 'Senior Engineer, TechCorp',
    avatar: 'SM',
    avatarColor: 'from-pink-500 to-rose-500',
  },
  {
    quote:
      "Our team went from zero to a full-featured SaaS in 3 days. Summon handled auth, billing, and the database — we just focused on the business logic.",
    author: 'James Liu',
    role: 'CTO, Scalify',
    avatar: 'JL',
    avatarColor: 'from-blue-500 to-cyan-500',
  },
  {
    quote:
      "As a designer who codes, Summon is a dream. I describe the UI I want and it generates pixel-perfect Tailwind components. Game changer.",
    author: 'Maria Santos',
    role: 'Design Engineer, Studio M',
    avatar: 'MS',
    avatarColor: 'from-green-500 to-teal-500',
  },
  {
    quote:
      "I was skeptical at first but the code quality is actually really good. It follows best practices, handles edge cases, and the type safety is solid.",
    author: 'David Park',
    role: 'Staff Engineer, DevFlow',
    avatar: 'DP',
    avatarColor: 'from-orange-500 to-amber-500',
  },
  {
    quote:
      "Summon replaced our entire backend setup workflow. What used to take days of configuration now takes minutes. Our velocity has tripled.",
    author: 'Emma Thompson',
    role: 'Product Engineer, Rapid.io',
    avatar: 'ET',
    avatarColor: 'from-indigo-500 to-purple-500',
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-brand-darker/30">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-6">
            <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">Testimonials</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
            Loved by{' '}
            <span className="gradient-text">developers</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Thousands of developers and teams are building their next big thing with Summon.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {testimonials.map((t) => (
            <div
              key={t.author}
              className="break-inside-avoid rounded-2xl border border-brand-border card-bg p-6 hover:border-brand-purple/40 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map((s) => (
                  <svg key={s} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 text-sm leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>

              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${t.avatarColor} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <div className="text-white text-sm font-semibold">{t.author}</div>
                  <div className="text-gray-500 text-xs">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
