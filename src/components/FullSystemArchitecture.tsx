import { motion } from 'framer-motion';
import { Brain, FileSearch, MessageSquareWarning, Radar, ShieldCheck, LifeBuoy, Newspaper, GraduationCap } from 'lucide-react';

const modules = [
  {
    icon: Brain,
    title: '1) Detection Engine (Core AI)',
    points: [
      'Text + URL detection with BERT-style NLP + Google Safe Browsing checks.',
      'Attachment scanning pipeline: OCR (Tesseract), voice-to-text (AssemblyAI), and PDF extraction (PyPDF).',
      'All extracted text is routed through a single phishing detection pipeline for consistency.',
    ],
  },
  {
    icon: MessageSquareWarning,
    title: '2) Smart Feedback Engine',
    points: [
      'Returns clear verdicts (Safe, Suspicious, Dangerous) with score and confidence cues.',
      'Explains why content is suspicious (urgency language, unknown domains, phishing patterns).',
      'Provides immediate advice: avoid links, verify sender via official channels, and report if needed.',
    ],
  },
  {
    icon: Radar,
    title: '3) Tracker Module (Safe OSINT View)',
    points: [
      'Shows domain age, SSL status, approximate IP region, and malicious reputation reports.',
      'Built with WHOIS + IP intelligence APIs (e.g., IPinfo) and reputation feeds.',
      'Designed to feel investigative while staying privacy-safe and realistic for MVP scope.',
    ],
  },
  {
    icon: ShieldCheck,
    title: '4) Prevention & Detection Page',
    points: [
      'Education content: how phishing works, scam red flags, and post-attack checklist.',
      'Can include a lightweight AI assistant for first-response guidance.',
      'Blends static security best practices with dynamic AI explanations.',
    ],
  },
  {
    icon: LifeBuoy,
    title: '5) Help & Support Module',
    points: [
      'FAQ plus a “What should I do now?” guided action flow.',
      'Issue-based triage (account takeover, payment fraud, identity theft) with step-by-step recovery.',
      'Prioritizes urgent next actions for users under active attack pressure.',
    ],
  },
  {
    icon: Newspaper,
    title: '6) News Bulletin',
    points: [
      'Ingest cybersecurity RSS feeds instead of manually curating every alert.',
      'Surface latest headlines from CERT advisories and trusted security blogs.',
      'Keeps users updated with minimal maintenance overhead.',
    ],
  },
  {
    icon: GraduationCap,
    title: '7) Awareness Section',
    points: [
      'Interactive mini-quizzes: “Is this message phishing?”.',
      'Real-vs-fake message comparisons to train pattern recognition.',
      'Reinforces learning via scenario-based practice and quick feedback.',
    ],
  },
  {
    icon: FileSearch,
    title: 'Suggested Tech Stack',
    points: [
      'Backend: FastAPI (Python).',
      'AI/NLP: Hugging Face Transformers.',
      'File handling + extraction: PyPDF + Tesseract OCR (+ AssemblyAI for audio transcription).',
    ],
  },
];

export function FullSystemArchitecture() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">Architecture Blueprint</p>
          <h2 className="text-3xl lg:text-4xl font-bold mb-3">Full Phishing Defense System Architecture</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            A practical MVP plan that combines AI detection, explainable feedback, OSINT-style URL intelligence,
            prevention education, guided support, live news, and awareness training.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5 max-w-6xl mx-auto">
          {modules.map((module, i) => {
            const Icon = module.icon;
            return (
              <motion.article
                key={module.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Icon className="w-4 h-4" />
                  </span>
                  <h3 className="font-semibold">{module.title}</h3>
                </div>
                <ul className="space-y-2">
                  {module.points.map((point) => (
                    <li key={point} className="text-sm text-muted-foreground leading-relaxed list-disc ml-5">
                      {point}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
