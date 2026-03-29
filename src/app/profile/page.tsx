"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { User, Calendar, Mail, Phone, Upload } from "lucide-react";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem("currentUser");
    if (data) {
      setUser(JSON.parse(data));
    } else {
      router.push("/login");
    }
  }, [router]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem("currentUser", JSON.stringify(user));
    
    // Also update in mockUsers list
    const users = JSON.parse(localStorage.getItem("mockUsers") || "[]");
    const updatedUsers = users.map((u: any) => 
      u[user.email ? "email" : "phone"] === user[user.email ? "email" : "phone"] ? user : u
    );
    localStorage.setItem("mockUsers", JSON.stringify(updatedUsers));
    alert("Profile saved successfully!");
  };

  if (!user) return null;

  return (
    <div className={styles.container}>
      <motion.div 
        className={`glass-panel ${styles.profileCard}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className={styles.avatarSection}>
          <div className={styles.avatar}>
            <User size={48} color="var(--accent-cyan)" />
          </div>
          <button type="button" className={styles.uploadBtn}>
            <Upload size={14} /> Upload Photo
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSave}>
          <div className={styles.inputGroup}>
            <label>Full Name</label>
            <div className={styles.inputWithIcon}>
               <User size={18} className={styles.inputIcon} />
               <input 
                 type="text" 
                 className="input-glass" 
                 value={user.name || ""} 
                 onChange={(e) => setUser({...user, name: e.target.value})}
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
                 value={user.age || ""} 
                 onChange={(e) => setUser({...user, age: e.target.value})}
               />
            </div>
          </div>

          {user.email && (
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <div className={styles.inputWithIcon}>
                 <Mail size={18} className={styles.inputIcon} />
                 <input 
                   type="email" 
                   className="input-glass" 
                   value={user.email} 
                   disabled
                   style={{ opacity: 0.6 }}
                 />
              </div>
            </div>
          )}

          {user.phone && (
            <div className={styles.inputGroup}>
              <label>Mobile Number</label>
              <div className={styles.inputWithIcon}>
                 <Phone size={18} className={styles.inputIcon} />
                 <input 
                   type="tel" 
                   className="input-glass" 
                   value={user.phone} 
                   disabled
                   style={{ opacity: 0.6 }}
                 />
              </div>
            </div>
          )}

          <button type="submit" className={`btn-primary ${styles.saveBtn}`}>
            Save Profile
          </button>
        </form>
      </motion.div>
    </div>
  );
}
