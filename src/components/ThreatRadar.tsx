import { motion } from 'framer-motion';

const threats = [
  { rank: 1, name: 'UPI Fraud', count: '3,847', change: '+12%', up: true },
  { rank: 2, name: 'KYC Scam', count: '2,931', change: '+8%', up: true },
  { rank: 3, name: 'Phishing SMS', count: '2,156', change: '-3%', up: false },
  { rank: 4, name: 'Vishing Calls', count: '1,842', change: '+15%', up: true },
  { rank: 5, name: 'Fake Jobs', count: '1,293', change: '+22%', up: true },
];

export function ThreatRadar() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-lg">📡</span>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Live Threat Radar</span>
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-3">Active Scam Threats in India</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Real-time visualization of scam patterns detected across the country. Stay aware of emerging threats.
        </p>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-6 flex items-center justify-center relative overflow-hidden"
          >
            <div className="text-center">
              <span className="text-6xl">🇮🇳</span>
              <div className="mt-4 flex items-center justify-center gap-2">
                <div className="h-2 w-2 rounded-full bg-danger animate-pulse" />
                <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">Scanning</span>
              </div>
            </div>
            {/* Floating dots */}
            {[
              'top-8 left-12', 'top-16 right-16', 'bottom-12 left-20', 'top-24 left-32', 'bottom-20 right-12'
            ].map((pos, i) => (
              <motion.div
                key={i}
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                className={`absolute ${pos} h-2 w-2 rounded-full ${i % 3 === 0 ? 'bg-danger' : i % 3 === 1 ? 'bg-warning' : 'bg-primary'}`}
              />
            ))}
          </motion.div>

          {/* Threat list */}
          <div className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-semibold mb-4">🔥 Top Scam Types This Week</h3>
            <div className="space-y-3">
              {threats.map((t, i) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, x: 10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-center justify-between bg-muted rounded-xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-muted-foreground">#{t.rank}</span>
                    <span className="text-sm font-medium">{t.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono font-semibold">{t.count}</span>
                    <span className={`text-xs font-medium ${t.up ? 'text-danger' : 'text-success'}`}>{t.change}</span>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="flex gap-3 mt-5">
              {[
                { label: 'Dangerous', color: 'bg-danger' },
                { label: 'Suspicious', color: 'bg-warning' },
                { label: 'Blocked', color: 'bg-primary' },
              ].map(l => (
                <span key={l.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className={`h-2 w-2 rounded-full ${l.color}`} />
                  {l.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
