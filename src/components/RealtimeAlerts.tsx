import { motion } from 'framer-motion';
import { Bell, Shield, Zap, RefreshCw, Play } from 'lucide-react';

export function RealtimeAlerts() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-lg">🔔</span>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Real-Time Protection</span>
        </div>
        <h2 className="text-3xl lg:text-4xl font-bold text-center mb-3">Instant Spam Detection Alerts</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          PhishGuard monitors your incoming messages in real-time and instantly alerts you when a scam or phishing attempt is detected.
        </p>

        <div className="grid lg:grid-cols-2 gap-10 max-w-5xl mx-auto items-center">
          {/* Phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mx-auto"
          >
            <div className="w-64 bg-foreground rounded-[2rem] p-2 shadow-2xl">
              <div className="bg-background rounded-[1.5rem] overflow-hidden">
                <div className="bg-foreground text-primary-foreground px-4 py-2 flex items-center justify-between text-xs">
                  <span>9:41</span>
                  <div className="flex gap-1">
                    <span>📶</span>
                    <span>🔋</span>
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2 mb-4">
                    <Shield className="w-5 h-5 text-primary" />
                    <span className="font-bold text-sm">PhishGuard</span>
                    <span className="text-xs">📱</span>
                  </div>
                  <div className="bg-muted rounded-xl p-3">
                    <p className="text-xs text-muted-foreground">Monitoring incoming messages...</p>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-xl p-3">
                    <div className="flex items-center gap-1 mb-1">
                      <Bell className="w-3 h-3 text-danger" />
                      <span className="text-xs font-semibold text-danger">Scam Detected!</span>
                    </div>
                    <p className="text-xs text-muted-foreground">Blocked KYC fraud SMS from +91-XXXXX</p>
                  </div>
                  <div className="bg-green-50 border border-green-200 rounded-xl p-3">
                    <div className="flex items-center gap-1 mb-1">
                      <Shield className="w-3 h-3 text-success" />
                      <span className="text-xs font-semibold text-success">Safe Message</span>
                    </div>
                    <p className="text-xs text-muted-foreground">OTP from your bank verified as legitimate</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features */}
          <div className="space-y-6">
            {[
              { icon: Shield, title: 'Background Protection', desc: 'Scans every incoming message automatically without draining your battery.' },
              { icon: Zap, title: 'Instant Notifications', desc: 'Get alerted within seconds with threat level and confidence score.' },
              { icon: RefreshCw, title: 'Realtime Database Sync', desc: 'All alerts are stored in our secure backend and synced across your devices in real-time.' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <f.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted-foreground">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
