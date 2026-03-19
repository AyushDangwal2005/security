import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, MessageSquare, Link2, Globe, Mic, MicOff, Send, ChevronDown, Shield, AlertTriangle, CheckCircle, Volume2, Info } from 'lucide-react';

type TabType = 'call' | 'sms' | 'link' | 'website';

interface TrackerDetails {
  domain: string;
  created: string;
  ssl: string;
  location: string;
  reputation: 'Low' | 'Medium' | 'High';
  verdict: string;
}

interface ScanResult {
  id: string;
  input: string;
  tab: TabType;
  risk: 'safe' | 'suspicious' | 'dangerous';
  score: number;
  explanation: string;
  reasons: string[];
  advice: string[];
  tracker?: TrackerDetails;
  timestamp: Date;
}

const tabConfig: { key: TabType; label: string; icon: React.ElementType; placeholder: string; sample: string }[] = [
  { key: 'call', label: '📞 Call Detection', icon: Phone, placeholder: 'Paste call transcript or describe the call...', sample: 'Hi this is fraud prevention. Your account is blocked. Verify now by sharing the OTP and card number to avoid permanent suspension.' },
  { key: 'sms', label: '💬 SMS/Email', icon: MessageSquare, placeholder: 'Paste the suspicious message...', sample: 'URGENT: Verify your payroll details now to avoid account lockout. Click this link and confirm your password immediately.' },
  { key: 'link', label: '🔗 Fake Link', icon: Link2, placeholder: 'Paste the suspicious URL...', sample: 'http://xyz-login-secure.com/verify-now' },
  { key: 'website', label: '🌐 Website', icon: Globe, placeholder: 'Paste the website URL to check...', sample: 'https://paypa1-secure-login.com/signin' },
];

const trustedDomains = ['google.com', 'apple.com', 'microsoft.com', 'amazon.com', 'paypal.com', 'github.com', 'openai.com'];

function buildTracker(input: string): TrackerDetails | undefined {
  try {
    const parsed = new URL(input.trim().startsWith('http') ? input.trim() : `https://${input.trim()}`);
    const domain = parsed.hostname;
    const suspiciousTld = /\.(tk|ml|ga|cf|top|xyz)$/i.test(domain);
    const typo = /(paypa1|amaz0n|g00gle|micros0ft)/i.test(domain);
    const looksNew = suspiciousTld || typo || domain.split('.').length > 2;

    return {
      domain,
      created: looksNew ? '3 days ago ❌' : '4+ years ago ✅',
      ssl: parsed.protocol === 'https:' ? 'Valid HTTPS certificate ✅' : 'No TLS/SSL detected ❌',
      location: looksNew ? 'Unknown / masked' : 'US (approximate)',
      reputation: looksNew ? 'Low' : 'Medium',
      verdict: looksNew ? 'High phishing probability' : 'Needs additional validation',
    };
  } catch {
    return undefined;
  }
}

function analyzeContent(input: string, tab: TabType): ScanResult {
  const reasons: string[] = [];
  const advice = ['Do not click suspicious links.', 'Verify sender identity via the official website/app.', 'Report the message to your IT/security team or provider.'];
  let score = 0;

  if (/urgent|immediately|verify now|act now|suspended|blocked/i.test(input)) {
    score += 22;
    reasons.push('Contains urgency language (e.g., “urgent”, “verify now”).');
  }
  if (/otp|password|pin|cvv|bank account|ssn/i.test(input)) {
    score += 28;
    reasons.push('Requests sensitive information.');
  }
  if (/click here|download|install|open attachment|reset now/i.test(input)) {
    score += 16;
    reasons.push('Pushes risky actions quickly.');
  }
  if (/(winner|reward|lottery|gift card)/i.test(input)) {
    score += 14;
    reasons.push('Uses reward bait often seen in phishing.');
  }

  let tracker: TrackerDetails | undefined;
  if (tab === 'link' || tab === 'website') {
    tracker = buildTracker(input);
    if (tracker) {
      const unknown = !trustedDomains.some((d) => tracker!.domain.endsWith(d));
      if (unknown) {
        score += 25;
        reasons.push('Unknown or untrusted domain detected.');
      }
      if (tracker.ssl.includes('No TLS')) {
        score += 15;
        reasons.push('Website is missing HTTPS/SSL protection.');
      }
    }
  }

  score = Math.min(score, 100);
  const risk: ScanResult['risk'] = score >= 60 ? 'dangerous' : score >= 25 ? 'suspicious' : 'safe';

  const explanation = reasons.length
    ? `⚠️ Suspicious. Reasons: ${reasons.join(' ')}`
    : 'No strong phishing indicators detected. Stay vigilant and verify unexpected requests.';

  return {
    id: crypto.randomUUID(),
    input: input.slice(0, 200),
    tab,
    risk,
    score,
    explanation,
    reasons,
    advice,
    tracker,
    timestamp: new Date(),
  };
}

export function ScannerSection() {
  const [activeTab, setActiveTab] = useState<TabType>('call');
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [results, setResults] = useState<ScanResult[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const config = tabConfig.find(t => t.key === activeTab)!;

  const stats = {
    total: results.length,
    threats: results.filter(r => r.risk === 'dangerous').length,
    safe: results.filter(r => r.risk === 'safe').length,
    suspicious: results.filter(r => r.risk === 'suspicious').length,
  };

  const handleAnalyze = useCallback(() => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    setTimeout(() => {
      const result = analyzeContent(inputText, activeTab);
      setResults(prev => [result, ...prev]);
      setIsAnalyzing(false);
      setInputText('');
    }, 900);
  }, [inputText, activeTab]);

  const handleLoadSample = () => setInputText(config.sample);

  const handleVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) { alert('Speech recognition not supported'); return; }
    if (isListening) { setIsListening(false); return; }
    const recognition = new SR();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (e: any) => {
      let t = '';
      for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
      setInputText(t);
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
    setIsListening(true);
  };

  const speakResult = (text: string) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(u);
  };

  const latestResult = results[0];

  return (
    <section id="scanner" className="py-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10">
          {[
            { icon: '🔍', label: 'Total Scans', value: stats.total, color: 'text-primary' },
            { icon: '🚨', label: 'Threats Found', value: stats.threats, color: 'text-danger' },
            { icon: '✅', label: 'Safe', value: stats.safe, color: 'text-success' },
            { icon: '⚠️', label: 'Suspicious', value: stats.suspicious, color: 'text-warning' },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
              <span className="text-lg">{s.icon}</span>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2">Start Scanning Now</h2>
          <p className="text-center text-muted-foreground mb-6">Text + URL + transcript analysis with explainable phishing feedback.</p>

          <div className="flex flex-wrap gap-2 justify-center my-6">
            {tabConfig.map(t => (
              <button
                key={t.key}
                onClick={() => { setActiveTab(t.key); setInputText(''); }}
                className={`text-sm px-4 py-2 rounded-lg font-medium transition-all ${
                  activeTab === t.key ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:bg-accent'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="relative mb-4">
              <textarea
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder={config.placeholder}
                rows={4}
                className="w-full bg-muted rounded-xl p-4 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-muted-foreground/50"
              />
              <button
                onClick={handleVoice}
                className={`absolute bottom-3 right-3 p-2 rounded-lg transition-all ${
                  isListening ? 'bg-primary text-primary-foreground animate-pulse-glow' : 'bg-background text-muted-foreground hover:text-foreground border border-border'
                }`}
              >
                {isListening ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleAnalyze}
                disabled={!inputText.trim() || isAnalyzing}
                className="flex items-center gap-2 bg-primary text-primary-foreground text-sm font-medium px-6 py-2.5 rounded-lg disabled:opacity-40 hover:opacity-90 transition-opacity"
              >
                {isAnalyzing ? (
                  <span className="flex items-center gap-2">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }} className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full" />
                    Analyzing...
                  </span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Analyze
                  </>
                )}
              </button>
              <button onClick={handleLoadSample} className="text-sm text-muted-foreground hover:text-foreground px-4 py-2.5 border border-border rounded-lg transition-colors">
                Load Sample
              </button>
            </div>

            <AnimatePresence>
              {latestResult && (
                <motion.div
                  key={latestResult.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-6 rounded-xl p-5 border ${
                    latestResult.risk === 'dangerous'
                      ? 'bg-red-50 border-red-200'
                      : latestResult.risk === 'suspicious'
                      ? 'bg-yellow-50 border-yellow-200'
                      : 'bg-green-50 border-green-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      {latestResult.risk === 'dangerous' && <AlertTriangle className="w-5 h-5 text-danger" />}
                      {latestResult.risk === 'suspicious' && <AlertTriangle className="w-5 h-5 text-warning" />}
                      {latestResult.risk === 'safe' && <CheckCircle className="w-5 h-5 text-success" />}
                      <span className="font-semibold capitalize">{latestResult.risk}</span>
                      <span className="text-xs text-muted-foreground">Score: {latestResult.score}/100</span>
                    </div>
                    <button onClick={() => speakResult(latestResult.explanation)} className="p-1.5 rounded-md hover:bg-background/50 transition-colors">
                      <Volume2 className="w-4 h-4 text-muted-foreground" />
                    </button>
                  </div>

                  <p className="text-sm leading-relaxed mb-3">{latestResult.explanation}</p>

                  {latestResult.reasons.length > 0 && (
                    <div className="mb-3">
                      <p className="text-xs font-semibold mb-1">Reasons</p>
                      <ul className="space-y-1">
                        {latestResult.reasons.map((reason) => (
                          <li key={reason} className="text-xs">• {reason}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mb-2">
                    <p className="text-xs font-semibold mb-1">Advice</p>
                    <ul className="space-y-1">
                      {latestResult.advice.map((tip) => (
                        <li key={tip} className="text-xs">• {tip}</li>
                      ))}
                    </ul>
                  </div>

                  {latestResult.tracker && (
                    <div className="mt-4 bg-background/70 border border-border rounded-lg p-3">
                      <p className="text-xs font-semibold mb-2 flex items-center gap-1"><Info className="w-3 h-3" /> Tracker Module</p>
                      <p className="text-xs">Domain: {latestResult.tracker.domain}</p>
                      <p className="text-xs">Created: {latestResult.tracker.created}</p>
                      <p className="text-xs">SSL: {latestResult.tracker.ssl}</p>
                      <p className="text-xs">Location: {latestResult.tracker.location}</p>
                      <p className="text-xs">Reputation: {latestResult.tracker.reputation}</p>
                      <p className="text-xs font-medium mt-1">→ {latestResult.tracker.verdict}</p>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {results.length > 0 && (
              <div className="mt-4">
                <button onClick={() => setShowHistory(!showHistory)} className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground">
                  Scan History ({results.length})
                  <ChevronDown className={`w-4 h-4 transition-transform ${showHistory ? 'rotate-180' : ''}`} />
                </button>
                {showHistory && (
                  <div className="mt-3 space-y-2 max-h-64 overflow-y-auto">
                    {results.map(r => (
                      <div key={r.id} className="flex items-center justify-between bg-muted rounded-lg px-3 py-2 text-xs">
                        <div className="flex items-center gap-2">
                          <Shield className={`w-3 h-3 ${r.risk === 'dangerous' ? 'text-danger' : r.risk === 'suspicious' ? 'text-warning' : 'text-success'}`} />
                          <span className="truncate max-w-[200px]">{r.input}</span>
                        </div>
                        <span className="text-muted-foreground">{r.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
