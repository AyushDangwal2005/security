import { useState } from 'react';
import { motion } from 'framer-motion';

const questions = [
  {
    q: 'Your bank calls asking for your OTP to "verify" a transaction. What should you do?',
    options: ['Share OTP — it\'s the bank!', 'Hang up & call bank directly', 'Share partial OTP'],
    correct: 1,
  },
  {
    q: 'You receive an SMS with a link to update your KYC. The URL ends in ".xyz". What do you do?',
    options: ['Click and update KYC', 'Ignore and report as spam', 'Forward to friends to warn'],
    correct: 1,
  },
  {
    q: 'Someone on WhatsApp offers you a job earning ₹5000/day for just liking videos. Your response?',
    options: ['Sign up immediately', 'Ask for more details', 'Block and report — it\'s a scam'],
    correct: 2,
  },
  {
    q: 'You get an email saying you won ₹10 lakhs in a lottery you never entered. What now?',
    options: ['Claim the prize', 'Delete it — lotteries don\'t work that way', 'Reply asking for proof'],
    correct: 1,
  },
];

export function ScamQuiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === questions[currentQ].correct) {
      setScore(s => s + 1);
    }
    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ(q => q + 1);
        setSelected(null);
      } else {
        setFinished(true);
      }
    }, 1000);
  };

  const restart = () => { setCurrentQ(0); setScore(0); setSelected(null); setFinished(false); };

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-3">
          <span className="text-lg">🧪</span>
          <span className="text-xs font-semibold uppercase tracking-widest text-primary">Scam Awareness Quiz</span>
        </div>
        <h2 className="text-3xl font-bold text-center mb-3">Can You Spot the Scam?</h2>
        <p className="text-center text-muted-foreground mb-10">Test your scam detection skills with real-world scenarios</p>

        <div className="max-w-2xl mx-auto bg-card border border-border rounded-2xl p-6">
          {finished ? (
            <div className="text-center py-8">
              <span className="text-5xl mb-4 block">{score === questions.length ? '🏆' : score >= 2 ? '👍' : '⚠️'}</span>
              <h3 className="text-2xl font-bold mb-2">Score: {score}/{questions.length}</h3>
              <p className="text-muted-foreground mb-6">
                {score === questions.length ? 'Perfect! You\'re scam-proof!' : score >= 2 ? 'Good awareness! Keep learning.' : 'Be careful — review our safety tips!'}
              </p>
              <button onClick={restart} className="bg-primary text-primary-foreground px-6 py-2 rounded-lg text-sm font-medium">
                Try Again
              </button>
            </div>
          ) : (
            <>
              <div className="flex justify-between text-xs text-muted-foreground mb-4">
                <span>Question {currentQ + 1} of {questions.length}</span>
                <span>Score: {score}</span>
              </div>
              <h3 className="font-semibold text-lg mb-5">{questions[currentQ].q}</h3>
              <div className="space-y-2">
                {questions[currentQ].options.map((opt, i) => (
                  <motion.button
                    key={i}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelect(i)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-medium border transition-all ${
                      selected === null
                        ? 'border-border hover:border-primary hover:bg-primary/5'
                        : i === questions[currentQ].correct
                        ? 'border-success bg-green-50'
                        : selected === i
                        ? 'border-danger bg-red-50'
                        : 'border-border opacity-50'
                    }`}
                  >
                    <span className="text-muted-foreground mr-2">{String.fromCharCode(65 + i)}.</span>
                    {opt}
                  </motion.button>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
