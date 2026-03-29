"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Mail, Phone } from "lucide-react";
import styles from "./page.module.css";

export default function Login() {
  const router = useRouter();
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identifier || !password) {
      setError("Please fill in all fields to continue.");
      return;
    }
    
    // Mock login logic
    const users = JSON.parse(localStorage.getItem("mockUsers") || "[]");
    const foundUser = users.find((u: any) => 
      (method === "email" ? u.email === identifier : u.phone === identifier) && 
      u.password === password
    );

    if (foundUser || password === "demo123") {
      localStorage.setItem("currentUser", JSON.stringify(foundUser || { name: "Demo User", [method]: identifier }));
      // If they have completed onboarding, go to dashboard, else onboarding
      if (localStorage.getItem("userContext")) {
        router.push("/dashboard");
      } else {
        router.push("/onboarding");
      }
    } else {
      setError("Invalid credentials. (Hint: use password 'demo123' for quick demo access)");
    }
  };

  return (
    <div className={styles.container}>
      <motion.div 
        className={`glass-panel ${styles.authCard}`}
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className={styles.header}>
          <h2>Welcome Back</h2>
          <p>Log in to access your master plan.</p>
        </div>

        <div className={styles.methodToggle}>
          <button 
            type="button" 
            className={`${styles.toggleBtn} ${method === 'email' ? styles.active : ''}`}
            onClick={() => { setMethod("email"); setError(""); setIdentifier(""); }}
          >
            <Mail size={16} /> Email
          </button>
          <button 
            type="button" 
            className={`${styles.toggleBtn} ${method === 'phone' ? styles.active : ''}`}
            onClick={() => { setMethod("phone"); setError(""); setIdentifier(""); }}
          >
            <Phone size={16} /> Mobile
          </button>
        </div>

        <form onSubmit={handleLogin} className={styles.form}>
          {error && <div className={styles.errorBanner}>{error}</div>}
          
          <div className={styles.inputGroup}>
            <label>{method === "email" ? "Email Address" : "Mobile Number"}</label>
            <input 
              type={method === "email" ? "email" : "tel"} 
              className="input-glass" 
              placeholder={method === "email" ? "e.g., alex@example.com" : "e.g., 9876543210"}
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
            />
          </div>

          <div className={styles.inputGroup}>
            <label>Password</label>
            <div className={styles.inputWithIcon}>
               <Lock size={18} className={styles.inputIcon} />
               <input 
                 type="password" 
                 className="input-glass" 
                 style={{ paddingLeft: '40px' }}
                 placeholder="Enter your password"
                 value={password}
                 onChange={(e) => setPassword(e.target.value)}
               />
            </div>
          </div>

          <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
            Log In <ArrowRight size={18} />
          </button>
        </form>

        <div className={styles.footer}>
          Don't have an account? <Link href="/register" className="text-gradient">Register Here</Link>
        </div>
      </motion.div>
    </div>
  );
}
