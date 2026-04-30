export default function LogoStrip() {
  const companies = [
    'Next.js', 'Supabase', 'Stripe', 'Vercel', 'OpenAI', 'Tailwind', 'Prisma', 'TypeScript'
  ];

  return (
    <section className="border-y border-brand-border bg-brand-darker/50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-gray-600 text-xs font-semibold uppercase tracking-widest mb-8">
          Powered by the best tools in the ecosystem
        </p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {companies.map((name) => (
            <div
              key={name}
              className="text-gray-600 hover:text-gray-400 font-semibold text-sm tracking-wide transition-colors duration-200 cursor-default"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
