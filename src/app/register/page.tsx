"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Lock, Mail, Phone, User, Calendar } from "lucide-react";
import styles from "../login/page.module.css";

export default function Register() {
  const router = useRouter();
  const [method, setMethod] = useState<"email" | "phone">("email");
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    identifier: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.age || !formData.identifier || !formData.password) {
      setError("Please fill in all fields to create your account.");
      return;
    }
    
    // Mock register logic
    const users = JSON.parse(localStorage.getItem("mockUsers") || "[]");
    
    const exists = users.find((u: any) => 
      (method === "email" ? u.email === formData.identifier : u.phone === formData.identifier)
    );

    if (exists) {
      setError("This account already exists. Please log in.");
      return;
    }

    const newUser = {
      name: formData.name,
      age: formData.age,
      [method]: formData.identifier,
      password: formData.password
    };

    users.push(newUser);
    localStorage.setItem("mockUsers", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

    setSuccess(true);
    setTimeout(() => {
      router.push("/onboarding");
    }, 1500);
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
          <h2>Create Account</h2>
          <p>Join AI Money Mentor today.</p>
        </div>

        <div className={styles.methodToggle}>
          <button 
            type="button" 
            className={`${styles.toggleBtn} ${method === 'email' ? styles.active : ''}`}
            onClick={() => { setMethod("email"); setError(""); setFormData({...formData, identifier: ""}); }}
          >
            <Mail size={16} /> Email
          </button>
          <button 
            type="button" 
            className={`${styles.toggleBtn} ${method === 'phone' ? styles.active : ''}`}
            onClick={() => { setMethod("phone"); setError(""); setFormData({...formData, identifier: ""}); }}
          >
            <Phone size={16} /> Mobile
          </button>
        </div>

        <form onSubmit={handleRegister} className={styles.form}>
          {error && <div className={styles.errorBanner}>{error}</div>}
          {success && <div className={styles.successBanner}>Account created! Auto-logging in... (Verification Mocked)</div>}

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
             <div className={styles.inputGroup}>
               <label>Full Name</label>
               <div className={styles.inputWithIcon}>
                  <User size={18} className={styles.inputIcon} />
                  <input 
                    type="text" 
                    className="input-glass" 
                    style={{ paddingLeft: '40px' }}
                    placeholder="e.g., Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
               </div>
             </div>
             
             <div className={styles.inputGroup}>
               <label>Age</label>
               <div className={styles.inputWithIcon}>
                  <Calendar size={18} className={styles.inputIcon} />
                  <input 
                    type="number" 
                    className="input-glass" 
                    style={{ paddingLeft: '40px' }}
                    placeholder="28"
                    value={formData.age}
                    onChange={(e) => setFormData({...formData, age: e.target.value})}
                  />
               </div>
             </div>
          </div>
          
          <div className={styles.inputGroup}>
            <label>{method === "email" ? "Email Address" : "Mobile Number"}</label>
            <input 
              type={method === "email" ? "email" : "tel"} 
              className="input-glass" 
              placeholder={method === "email" ? "e.g., alex@example.com" : "e.g., 9876543210"}
              value={formData.identifier}
              onChange={(e) => setFormData({...formData, identifier: e.target.value})}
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
                 placeholder="Create a password"
                 value={formData.password}
                 onChange={(e) => setFormData({...formData, password: e.target.value})}
               />
            </div>
          </div>

          <button type="submit" className={`btn-primary ${styles.submitBtn}`} disabled={success}>
            Sign Up <ArrowRight size={18} />
          </button>
        </form>

        <div className={styles.footer}>
          Already have an account? <Link href="/login" className="text-gradient">Log In</Link>
        </div>
      </motion.div>
    </div>
  );
}
