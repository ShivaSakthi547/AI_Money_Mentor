"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ShieldCheck, TrendingUp, PiggyBank } from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.hero}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1 variants={itemVariants} className={styles.title}>
          Master Your Money with <br />
          <span className="text-gradient">AI Money Mentor</span>
        </motion.h1>
        
        <motion.p variants={itemVariants} className={styles.subtitle}>
          Your intelligent financial advisor that helps you save tax, invest smart, and reach your goals. Simple, actionable, and built for you.
        </motion.p>
        
        <motion.div variants={itemVariants} className={styles.ctaGroup}>
          <Link href="/onboarding" className="btn-primary">
            Start My Free Plan <ArrowRight size={20} />
          </Link>
        </motion.div>
      </motion.div>

      <motion.div
        className={styles.features}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={itemVariants} className="glass-panel">
          <div className={styles.iconWrapper}>
            <ShieldCheck size={32} />
          </div>
          <h3>Smart Tax Planning</h3>
          <p>Discover easy ways to save tax under the latest regimes. Keep more of your hard-earned salary.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-panel">
          <div className={styles.iconWrapper}>
            <TrendingUp size={32} />
          </div>
          <h3>Growth Investments</h3>
          <p>Get simple, beginner-friendly advice on where to put your money for the best safe returns.</p>
        </motion.div>

        <motion.div variants={itemVariants} className="glass-panel">
          <div className={styles.iconWrapper}>
            <PiggyBank size={32} />
          </div>
          <h3>Goal Tracking</h3>
          <p>Plan for a house, car, or retirement with a realistic step-by-step roadmap that actually works.</p>
        </motion.div>
      </motion.div>
    </div>
  );
}
