import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Paste or Upload',
    desc: 'Copy the suspicious message, link, or call transcript and paste it into PhishGuard.',
    img: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=300&q=80',
  },
  {
    num: '02',
    title: 'AI Analyzes',
    desc: 'Our advanced AI engine scans for known scam patterns, phishing attempts, and fraud indicators.',
    img: 'https://images.unsplash.com/photo-1677442135703-1787eea5ce01?w=300&q=80',
  },
  {
    num: '03',
    title: 'Get Result',
    desc: 'Receive a detailed safety report with risk score, explanation, and voice guidance in seconds.',
    img: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=300&q=80',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl lg:text-4xl font-bold mb-3">How PhishGuard Works</h2>
          <p className="text-muted-foreground">Three simple steps to stay protected</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border"
            >
              <div className="relative">
                <img src={step.img} alt={step.title} className="w-full h-44 object-cover" />
                <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {step.num}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
