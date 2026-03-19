import { motion, AnimatePresence } from 'framer-motion';
import { Search, Trash2, Clock } from 'lucide-react';
import type { Detection } from '@/hooks/useDetection';

interface SideDetectionProps {
  detections: Detection[];
  onClear: () => void;
}

export function SideDetection({ detections, onClear }: SideDetectionProps) {
  return (
    <aside className="w-80 border-l border-border bg-surface flex flex-col h-full">
      <div className="p-4 border-b border-border flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Search className="w-4 h-4 text-muted-foreground" />
          <span className="text-sm font-medium">Side Detection</span>
        </div>
        {detections.length > 0 && (
          <button onClick={onClear} className="text-muted-foreground hover:text-foreground transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        <AnimatePresence initial={false}>
          {detections.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Search className="w-8 h-8 mx-auto mb-3 opacity-30" />
              <p className="text-xs">No detections yet</p>
              <p className="text-xs mt-1">Type or speak to analyze</p>
            </div>
          ) : (
            detections.map((d) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="bg-background rounded-lg p-3 shadow-card text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-primary font-medium uppercase tracking-widest" style={{ fontSize: '10px' }}>
                    {d.intent}
                  </span>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span style={{ fontSize: '10px' }}>
                      {d.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
                <p className="text-muted-foreground truncate">{d.input}</p>
                <code className="block font-mono text-foreground bg-muted rounded px-2 py-1.5 break-all leading-relaxed">
                  {d.solution}
                </code>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
