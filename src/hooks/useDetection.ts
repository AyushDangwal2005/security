import { useState, useCallback } from 'react';

export interface Detection {
  id: string;
  input: string;
  intent: string;
  constraints: string;
  solution: string;
  timestamp: Date;
}

function analyzeInput(input: string): Detection {
  const words = input.trim().split(/\s+/);
  const hasQuestion = input.includes('?');
  const hasMath = /[\d+\-*/=()%]/.test(input);
  const hasComparison = /(vs|versus|compare|better|worse|difference)/i.test(input);

  let intent = 'General Analysis';
  let constraints = 'No constraints detected';
  let solution = '';

  if (hasMath) {
    intent = 'Mathematical Computation';
    constraints = 'Numeric precision required';
    try {
      const sanitized = input.replace(/[^0-9+\-*/().%\s]/g, '');
      if (sanitized.trim()) {
        const result = Function('"use strict";return (' + sanitized + ')')();
        solution = `COMPUTE(${sanitized.trim()}) → ${result}`;
      } else {
        solution = `ANALYZE(math_context) → Extract numeric values and apply operations`;
      }
    } catch {
      solution = `PARSE_ERROR → Input contains math-like patterns but isn't directly computable. Break into sub-expressions.`;
    }
  } else if (hasComparison) {
    intent = 'Comparative Analysis';
    constraints = 'Multi-factor evaluation needed';
    const parts = input.split(/\bvs\b|\bversus\b|\bcompare\b/i).map(s => s.trim()).filter(Boolean);
    solution = parts.length >= 2
      ? `COMPARE(${parts.map(p => `"${p.slice(0, 30)}"`).join(', ')}) → Evaluate on: [cost, performance, scalability, ease_of_use]`
      : `COMPARE(input) → Identify comparison targets, then evaluate on standard metrics`;
  } else if (hasQuestion) {
    intent = 'Question Resolution';
    constraints = 'Direct answer expected';
    solution = `RESOLVE("${input.slice(0, 60)}") → Decompose → Research → Synthesize → Validate`;
  } else if (words.length > 20) {
    intent = 'Text Analysis';
    constraints = 'Content summarization and extraction';
    solution = `EXTRACT(text[${words.length} words]) → Key themes: [${words.slice(0, 3).join(', ')}...] → Summarize → Actionable insights`;
  } else {
    intent = 'Pattern Recognition';
    constraints = 'Context-dependent analysis';
    solution = `DETECT("${input.slice(0, 40)}") → Context mapping → Pattern match → Solution synthesis`;
  }

  return {
    id: crypto.randomUUID(),
    input: input.slice(0, 100),
    intent,
    constraints,
    solution,
    timestamp: new Date(),
  };
}

export function useDetection() {
  const [detections, setDetections] = useState<Detection[]>([]);
  const [currentDetection, setCurrentDetection] = useState<Detection | null>(null);

  const detect = useCallback((input: string) => {
    if (!input.trim()) return;
    const detection = analyzeInput(input);
    setCurrentDetection(detection);
    setDetections(prev => [detection, ...prev].slice(0, 50));
    return detection;
  }, []);

  const clearHistory = useCallback(() => {
    setDetections([]);
    setCurrentDetection(null);
  }, []);

  return { detections, currentDetection, detect, clearHistory };
}
