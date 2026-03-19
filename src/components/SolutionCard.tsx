import { motion } from 'framer-motion';
import { Volume2, VolumeX, Copy, Check } from 'lucide-react';
import type { Detection } from '@/hooks/useDetection';
import { useState } from 'react';

interface SolutionCardProps {
  detection: Detection | null;
  isSpeaking: boolean;
  onSpeak: (text: string) => void;
  onStopSpeaking: () => void;
}

export function SolutionCard({ detection, isSpeaking, onSpeak, onStopSpeaking }: SolutionCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!detection) return;
    navigator.clipboard.writeText(detection.solution);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!detection) {
    return (
      <div className="bg-surface rounded-xl shadow-card p-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Awaiting Input</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Type a question, paste text, or use voice input to generate a solution formula.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      key={detection.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="bg-surface p-6 rounded-xl shadow-elevated animate-flash-blue"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">Logic Output</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={handleCopy}
            className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-accent-success" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => isSpeaking ? onStopSpeaking() : onSpeak(detection.solution)}
            className="p-1.5 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            {isSpeaking ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="bg-muted rounded-lg px-3 py-2">
            <span className="text-muted-foreground block mb-0.5">Intent</span>
            <span className="font-medium">{detection.intent}</span>
          </div>
          <div className="bg-muted rounded-lg px-3 py-2">
            <span className="text-muted-foreground block mb-0.5">Constraints</span>
            <span className="font-medium">{detection.constraints}</span>
          </div>
        </div>

        <code className="block font-mono text-sm text-foreground bg-muted rounded-lg px-4 py-3 leading-relaxed break-all">
          {detection.solution}
        </code>

        <p className="text-xs text-muted-foreground font-mono">
          Input Context + {detection.intent} + {detection.constraints} = Solution Schema
        </p>
      </div>
    </motion.div>
  );
}
