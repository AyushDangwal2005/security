import { motion } from 'framer-motion';
import { Mic, MicOff, Send } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface VoiceInputProps {
  isListening: boolean;
  transcript: string;
  onStartListening: () => void;
  onStopListening: () => void;
  onSubmit: (text: string) => void;
}

export function VoiceInput({ isListening, transcript, onStartListening, onStopListening, onSubmit }: VoiceInputProps) {
  const [inputText, setInputText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (transcript) {
      setInputText(transcript);
    }
  }, [transcript]);

  const handleSubmit = () => {
    const text = inputText.trim();
    if (!text) return;
    onSubmit(text);
    setInputText('');
    if (isListening) onStopListening();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="bg-surface rounded-xl shadow-card p-4">
      <div className="flex items-start gap-3">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={isListening ? onStopListening : onStartListening}
          className={`mt-1 p-3 rounded-xl transition-all ${
            isListening
              ? 'bg-primary text-primary-foreground animate-pulse-ring'
              : 'bg-muted text-muted-foreground hover:bg-accent hover:text-foreground'
          }`}
        >
          {isListening ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
        </motion.button>

        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? 'Listening... speak now' : 'Type your question, paste text, or press mic...'}
            rows={2}
            className="w-full bg-transparent text-sm resize-none focus:outline-none placeholder:text-muted-foreground/50 leading-relaxed"
          />
          {isListening && (
            <div className="flex items-center gap-1.5 mt-1">
              {[0, 1, 2, 3, 4].map(i => (
                <motion.div
                  key={i}
                  animate={{ height: [4, 16, 4] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                  className="w-1 rounded-full bg-primary"
                />
              ))}
              <span className="text-xs text-primary ml-2 font-medium">Recording</span>
            </div>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!inputText.trim()}
          className="mt-1 p-3 rounded-xl bg-primary text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
