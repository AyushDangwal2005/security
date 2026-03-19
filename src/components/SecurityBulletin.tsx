import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const news = [
  { icon: '🚨', tag: 'ALERT', date: '2026-03-18', source: 'CERT Feed', title: 'Credential-Harvesting Campaign Targets Business Mailboxes', content: 'Threat actors are using fake invoice and payroll notifications to redirect victims to counterfeit sign-in pages.' },
  { icon: '📱', tag: 'SCAM', date: '2026-03-17', source: 'Security Blog RSS', title: 'MFA Fatigue Attacks Linked to Phishing Kits', content: 'Attackers trigger repeated push notifications after stealing credentials to pressure users into approving logins.' },
  { icon: '🔒', tag: 'TIP', date: '2026-03-16', source: 'CISA Updates', title: 'How to Validate a Suspicious URL Safely', content: 'Use a scanner first, inspect domain spelling, and avoid direct clicking from unsolicited emails or texts.' },
  { icon: '⚠️', tag: 'ALERT', date: '2026-03-15', source: 'Threat Intel Blog', title: 'Voice Phishing (Vishing) Incidents Are Increasing', content: 'Scammers impersonate support staff and request urgent verification codes over phone calls.' },
  { icon: '🛡️', tag: 'TIP', date: '2026-03-14', source: 'CERT Advisory', title: 'Quick Response Steps After Clicking a Phishing Link', content: 'Reset passwords immediately, revoke active sessions, and enable stronger MFA before further account access.' },
  { icon: '📧', tag: 'SCAM', date: '2026-03-13', source: 'Security Research RSS', title: 'Fake Shared-Document Emails Deliver Credential Theft Pages', content: 'Messages mimic cloud collaboration tools and prompt victims to re-authenticate through malicious forms.' },
];

export function SecurityBulletin() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? news : news.slice(0, 4);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-lg">📰</span>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Security Bulletin</span>
        </div>
        <h2 className="text-3xl font-bold text-center mb-3">Latest Scam Alerts & Safety Tips</h2>
        <p className="text-center text-muted-foreground mb-6 max-w-2xl mx-auto">
          Pulled from cybersecurity feeds (CERT and trusted security blogs) so users can quickly review emerging scams.
        </p>

        {/* Ticker */}
        <div className="overflow-hidden border-y border-border py-3 mb-10">
          <div className="animate-ticker whitespace-nowrap flex">
            {[...news, ...news].map((n, i) => (
              <span key={i} className="text-sm mx-6 text-muted-foreground">
                {n.icon} {n.title}
              </span>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {visible.map((n, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpanded(expanded === i ? null : i)}
                className="w-full flex items-center gap-4 p-4 text-left hover:bg-muted/50 transition-colors"
              >
                <span className="text-2xl">{n.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-xs font-bold uppercase ${n.tag === 'ALERT' ? 'text-danger' : n.tag === 'SCAM' ? 'text-warning' : 'text-primary'}`}>{n.tag}</span>
                    <span className="text-xs text-muted-foreground">{n.date} • {n.source}</span>
                  </div>
                  <h3 className="font-semibold text-sm">{n.title}</h3>
                </div>
                <ChevronDown className={`w-4 h-4 text-muted-foreground transition-transform ${expanded === i ? 'rotate-180' : ''}`} />
              </button>
              {expanded === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-4 pb-4"
                >
                  <p className="text-sm text-muted-foreground leading-relaxed pl-10">{n.content}</p>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        {!showAll && (
          <div className="text-center mt-6">
            <button onClick={() => setShowAll(true)} className="text-sm text-primary font-medium hover:underline">
              View All {news.length} Updates
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
