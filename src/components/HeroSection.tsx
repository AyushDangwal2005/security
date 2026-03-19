import { motion } from 'framer-motion';
import { CheckCircle, Play } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <div className="container mx-auto px-4 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-1.5 mb-6">
              <span className="text-xs">🔬</span>
              <span className="text-xs font-mono font-medium text-muted-foreground">Advanced AI Protection</span>
            </div>

            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-extrabold leading-tight mb-6">
              Detect Every Scam{' '}
              <span className="text-gradient">Before It Reaches You</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-8 max-w-lg">
              PhishGuard AI instantly analyzes calls, messages, links and websites using advanced artificial intelligence to protect you and your family from fraud.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={() => document.getElementById('scanner')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary text-primary-foreground font-semibold px-8 py-3 rounded-xl hover:opacity-90 transition-opacity text-sm"
              >
                Start Scanning Free →
              </button>
              <button className="flex items-center gap-2 border border-border px-6 py-3 rounded-xl text-sm font-medium hover:bg-muted transition-colors">
                <Play className="w-4 h-4" />
                Watch How It Works
              </button>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-success" /> 10,000+ Scams Detected</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-success" /> 99.2% Accuracy Rate</span>
              <span className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-success" /> Free — No Sign Up Needed</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:block"
          >
            <img
              src="https://images.unsplash.com/photo-1563986768494-4641104bb346?w=700&q=85"
              alt="Person using laptop securely"
              className="rounded-2xl shadow-2xl w-full"
            />
          </motion.div>
        </div>
      </div>

      {/* Trust bar */}
      <div className="border-t border-b border-border bg-muted/50">
        <div className="container mx-auto px-4 py-4 flex flex-wrap justify-center gap-8 lg:gap-16 text-sm font-medium text-muted-foreground">
          <span className="flex items-center gap-2">🧠 AI-Powered Analysis</span>
          <span className="flex items-center gap-2">🔒 256-bit Secure</span>
          <span className="flex items-center gap-2">⚡ Real-time Detection</span>
          <span className="flex items-center gap-2">🆓 Always Free</span>
        </div>
      </div>
    </section>
  );
}
