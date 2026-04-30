import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden border border-brand-purple/30 bg-gradient-to-br from-brand-purple/20 via-brand-card to-brand-darker p-12 text-center">
          {/* Background decorations */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-purple/60 to-transparent" />
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-80 bg-brand-purple/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 left-1/4 w-60 h-60 bg-brand-pink/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-brand-purple/10 border border-brand-purple/30 rounded-full px-4 py-1.5 mb-8">
              <Sparkles className="w-3.5 h-3.5 text-brand-violet" />
              <span className="text-brand-violet text-xs font-semibold tracking-wide uppercase">Start building today</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">
              Your next app is one{' '}
              <span className="gradient-text">prompt away</span>
            </h2>

            <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10">
              Join thousands of developers who use Summon to ship faster, build better, and focus on what matters.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-purple to-brand-violet hover:from-brand-violet hover:to-brand-pink text-white font-semibold px-8 py-4 rounded-xl transition-all duration-200 glow-purple text-base"
              >
                <Sparkles className="w-4 h-4" />
                Get started free
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 border border-brand-border text-white hover:border-brand-purple/50 hover:bg-brand-purple/5 font-semibold px-8 py-4 rounded-xl transition-all duration-200 text-base"
              >
                Watch demo <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            <p className="text-gray-600 text-sm mt-6">No credit card required · Free plan available · Deploy in seconds</p>
          </div>
        </div>
      </div>
    </section>
  );
}
