"use client";

import Link from "next/link";
import { WalletCards, User } from "lucide-react";
import styles from "./Navbar.module.css";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // Check auth on load
    const currentUser = localStorage.getItem("currentUser");
    if (currentUser) {
      setUser(JSON.parse(currentUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setUser(null);
    router.push("/login");
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navContainer}>
        <Link href="/" className={styles.logo}>
          <WalletCards className={styles.logoIcon} />
          <span className="text-gradient">AI Money Mentor</span>
        </Link>
        <div className={styles.navLinks}>
          {user ? (
            <>
              <Link href="/" style={{ color: '#fff', fontWeight: 600 }}>Home</Link>
              <Link href="/dashboard" className="text-gradient" style={{ fontWeight: 600 }}>Dashboard</Link>
              <Link href="/track" style={{ color: '#fff', fontWeight: 600 }}>Track Savings</Link>
              <Link href="/profile" className={styles.profileBtn}>
                <User size={18} /> {user.name.split(" ")[0]}
              </Link>
              <button 
                className="btn-secondary" 
                style={{ padding: '8px 16px', fontSize: '0.9rem' }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link href="/login" style={{ color: '#fff', fontWeight: 600 }}>Log In</Link>
              <Link href="/register" className="btn-primary">
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
