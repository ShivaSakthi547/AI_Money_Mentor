"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { Trophy, ArrowRight, TrendingUp, AlertTriangle, Medal } from "lucide-react";
import styles from "./page.module.css";

export default function TrackSavings() {
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [savedAmount, setSavedAmount] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "fail">("idle");
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const stored = localStorage.getItem("userContext");
    if (!stored) {
      router.push("/onboarding");
      return;
    }
    const parsed = JSON.parse(stored);
    
    // Calculate progress if not exists
    if (typeof parsed.savedSoFar === "undefined") {
      parsed.savedSoFar = 0;
    }
    setData(parsed);
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!savedAmount || isNaN(Number(savedAmount))) return;
    
    const saved = Number(savedAmount);
    // Let's grab the AI planner target from localStorage if it was saved, or calculate a mock target
    const target = Math.ceil(Number(data.goal.amount) / Number(data.goal.months));
    
    // Update local storage history
    const history = data.history || [];
    history.push({ month: new Date().toLocaleString('default', { month: 'long', year: 'numeric' }), amount: saved });
    
    const newSavedTotal = data.savedSoFar + saved;
    const remaining = Math.max(0, Number(data.goal.amount) - newSavedTotal);
    
    // Update badges
    const badges = data.badges || [];
    if (saved >= target) {
      setStatus("success");
      badges.push(`Hit Target: ${new Date().toLocaleString('default', { month: 'short' })}`);
    } else {
      setStatus("fail");
    }

    const updatedData = { ...data, history, badges, savedSoFar: newSavedTotal, remainingAmount: remaining };
    localStorage.setItem("userContext", JSON.stringify(updatedData));
    setData(updatedData);

    setTimeout(() => {
      router.push("/dashboard");
    }, 4000);
  };

  if (!data) return null;

  const target = Math.ceil(Number(data.goal.amount) / Number(data.goal.months));

  return (
    <div className={styles.container}>
      {status === "success" && (
        <div className={styles.confetti}>
          {/* Mocking confetti with CSS animations in real world, but showing text here */}
        </div>
      )}

      <AnimatePresence>
        {status === "idle" && (
           <motion.div 
             className={`glass-panel ${styles.trackCard}`}
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             exit={{ opacity: 0, scale: 0.8, y: -50 }}
           >
             <div className={styles.header}>
               <Trophy size={48} className="text-gradient" />
               <h2>Month End Review</h2>
               <p>Your target for this month was <strong>₹{target}</strong></p>
             </div>
             
             <form onSubmit={handleSubmit} className={styles.form}>
               <label>How much did you actually save this month?</label>
               <div className={styles.currencyInput}>
                 <span>₹</span>
                 <input 
                   type="number" 
                   className="input-glass" 
                   style={{ fontSize: '1.5rem', padding: '16px 20px 16px 40px', textAlign: 'center' }}
                   placeholder="0"
                   value={savedAmount}
                   onChange={(e) => setSavedAmount(e.target.value)}
                 />
               </div>
               <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '16px', fontSize: '1.1rem' }}>
                 Submit Progress
               </button>
             </form>
           </motion.div>
        )}

        {status === "success" && (
          <motion.div 
             className={styles.resultCard}
             initial={{ opacity: 0, scale: 0.5 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ type: "spring", bounce: 0.5 }}
          >
             <div className={styles.pulseGlowSuccess}></div>
             <Medal size={80} color="#86efac" style={{ zIndex: 2 }} />
             <h1 className={styles.successText}>Congratulations! 🎉</h1>
             <p style={{ zIndex: 2 }}>You hit your savings target! You've been awarded a <strong>Monthly Achievement Badge</strong>!</p>
             <p className={styles.redirectText}>Redirecting to dashboard...</p>
          </motion.div>
        )}

        {status === "fail" && (
          <motion.div 
             className={styles.resultCard}
             initial={{ opacity: 0, scale: 0.8 }}
             animate={{ opacity: 1, scale: 1 }}
          >
             <div className={styles.pulseGlowWarn}></div>
             <TrendingUp size={80} color="#fca5a5" style={{ zIndex: 2 }} />
             <h1 className={styles.warnText}>Keep Going! 💪</h1>
             <p style={{ zIndex: 2 }}>You saved ₹{savedAmount}, which is a bit short of the ₹{target} target, but every rupee counts! Don't let this slow you down.</p>
             <p className={styles.redirectText}>Redirecting to dashboard...</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
