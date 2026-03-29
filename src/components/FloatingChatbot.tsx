"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Navigation } from "lucide-react";
import styles from "./FloatingChatbot.module.css";

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);

  const mockTips = [
    "Tip: Did you know reducing small daily expenses like ordering outside food can save you ₹3000 a month?",
    "Tip: Consider using a 50/30/20 rule: 50% Needs, 30% Wants, 20% Savings.",
    "Tip: If you have a bike, you can earn ₹5000+ per month working part-time delivery on weekends!",
    "Tip: Start an Emergency Fund first. Keep 3 months of expenses in a safe Liquid Fund."
  ];

  // Randomly select one tip everytime it's opened
  const [currentTip, setCurrentTip] = useState(mockTips[0]);

  const handleOpen = () => {
    setCurrentTip(mockTips[Math.floor(Math.random() * mockTips.length)]);
    setIsOpen(true);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className={`glass-panel ${styles.chatWindow}`}
          >
            <div className={styles.chatHeader}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <MessageCircle size={18} />
                <strong>Quick Help</strong>
              </div>
              <button className={styles.closeBtn} onClick={() => setIsOpen(false)}>
                <X size={18} />
              </button>
            </div>
            <div className={styles.chatBody}>
              <div className={styles.messageBubble}>
                {currentTip}
              </div>
            </div>
            <div className={styles.chatInput}>
              <input type="text" placeholder="Ask a question..." disabled className="input-glass" style={{ fontSize: '0.8rem', padding: '8px' }} />
              <button disabled className={styles.sendBtn} title="Mocked for demo"><Navigation size={16}/></button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className={styles.fab}
        onClick={isOpen ? () => setIsOpen(false) : handleOpen}
        animate={{
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </>
  );
}
