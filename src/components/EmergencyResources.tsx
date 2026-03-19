import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';

const categories = ['All', 'Emergency', 'Finance', 'Support', 'Online'] as const;

const resources = [
  { icon: '🚔', title: 'FTC Fraud Reporting', desc: 'Report phishing, identity theft, and online scams', phone: null, cat: 'Online', url: 'https://reportfraud.ftc.gov' },
  { icon: '📞', title: 'Emergency Services', desc: 'Police, fire, ambulance emergencies', phone: '911', cat: 'Emergency' },
  { icon: '🏦', title: 'Bank Fraud Hotline', desc: 'Unauthorized transactions and account takeover support', phone: 'Contact your bank', cat: 'Finance' },
  { icon: '🆔', title: 'Identity Theft Help', desc: 'Recovery plan and affidavit resources', phone: null, cat: 'Support', url: 'https://www.identitytheft.gov' },
  { icon: '🛡️', title: 'CISA Incident Guidance', desc: 'Practical steps for suspected cyber incidents', phone: null, cat: 'Online', url: 'https://www.cisa.gov' },
  { icon: '🌐', title: 'IC3 Complaint Center', desc: 'File internet crime complaints', phone: null, cat: 'Online', url: 'https://www.ic3.gov' },
];

const quickFlow = {
  'Account compromised': ['Change password immediately.', 'Sign out of all devices/sessions.', 'Enable MFA and review account recovery options.'],
  'Clicked phishing link': ['Disconnect from risky network if possible.', 'Run malware scan and browser cleanup.', 'Change credentials for impacted accounts.'],
  'Sent money to scammer': ['Contact your bank/payment provider now.', 'Request fraud reversal or transaction dispute.', 'File FTC/IC3 report and save all evidence.'],
};

type FlowKey = keyof typeof quickFlow;

export function EmergencyResources() {
  const [filter, setFilter] = useState<string>('All');
  const [issue, setIssue] = useState<FlowKey>('Account compromised');
  const filtered = filter === 'All' ? resources : resources.filter(r => r.cat === filter);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-lg">🆘</span>
          <span className="text-xs font-semibold uppercase tracking-widest text-danger">Help & Support</span>
        </div>
        <h2 className="text-3xl font-bold text-center mb-3">What Should I Do Now?</h2>
        <p className="text-center text-muted-foreground mb-8">Use the guided steps first, then contact the right official support channel.</p>

        <div className="max-w-3xl mx-auto bg-card border border-border rounded-2xl p-5 mb-8">
          <h3 className="font-semibold mb-3">Guided Recovery Flow</h3>
          <div className="flex flex-wrap gap-2 mb-4">
            {Object.keys(quickFlow).map((key) => (
              <button
                key={key}
                onClick={() => setIssue(key as FlowKey)}
                className={`text-xs font-medium px-3 py-1.5 rounded-full ${issue === key ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
              >
                {key}
              </button>
            ))}
          </div>
          <ul className="space-y-2">
            {quickFlow[issue].map((step) => (
              <li key={step} className="text-sm text-muted-foreground">• {step}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`text-xs font-medium px-4 py-1.5 rounded-full transition-all ${filter === c ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'}`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {filtered.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <span className="text-3xl mb-3 block">{r.icon}</span>
              <h3 className="font-semibold mb-1">{r.title}</h3>
              <p className="text-xs text-muted-foreground mb-4">{r.desc}</p>
              {r.phone ? (
                <a href={r.phone === 'Contact your bank' ? '#' : `tel:${r.phone}`} className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90">
                  <Phone className="w-3.5 h-3.5" />
                  {r.phone === 'Contact your bank' ? '🏦 Contact your bank' : `📞 ${r.phone}`}
                </a>
              ) : (
                <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-4 py-2 rounded-lg hover:opacity-90">
                  🌐 Visit Resource
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
