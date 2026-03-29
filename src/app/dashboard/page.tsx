"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { 
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, LineChart, Line 
} from "recharts";
import { Sparkles, TrendingUp, Target, Medal, User, ChevronRight, Activity, PieChart as PieIcon, BarChart3 } from "lucide-react";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [userData, setUserData] = useState<any>(null);

  useEffect(() => {
    async function fetchData() {
      const stored = localStorage.getItem("userContext");
      if (!stored) {
        router.push("/login");
        return;
      }
      const parsed = JSON.parse(stored);
      if (!parsed.savedSoFar) parsed.savedSoFar = 0;
      if (!parsed.history) parsed.history = [];
      if (!parsed.badges) parsed.badges = [];
      
      setUserData(parsed);

      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(parsed)
        });
        const result = await res.json();
        setData(result);
      } catch (err) {
        console.error("Failed to fetch AI plan", err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, [router]);

  if (loading) {
    return (
      <div className={styles.loaderContainer}>
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
          <Sparkles size={48} className="text-gradient" />
        </motion.div>
        <h2>Loading your Master Plan & Charts...</h2>
      </div>
    );
  }

  if (!data || !userData) return null;

  const progressPercent = Math.min(100, Math.floor((userData.savedSoFar / Number(userData.goal.amount)) * 100));
  const remainingAmount = Math.max(0, Number(userData.goal.amount) - userData.savedSoFar);

  // Chart 1: Income vs Expense Bar Data
  const barData = [
    { name: "Monthly Income", value: Number(userData.income), fill: "#86efac" },
    { name: "Total Expenses", value: Number(userData.totalExpenses), fill: "#fca5a5" },
    { name: "Target Saving", value: Number(data.planner.monthlySavingsNeeded), fill: "#66fcf1" }
  ];

  // Chart 2: Expenses Pie Data
  const exp = userData.expenses || {};
  const pieData = [
    { name: "Food", value: Number(exp.food || 0) },
    { name: "Clothes", value: Number(exp.clothes || 0) },
    { name: "Housing", value: Number(exp.housing || 0) },
    { name: "Education", value: Number(exp.education || 0) },
    { name: "Transport", value: Number(exp.transport || 0) },
    { name: "Bills", value: Number(exp.bills || 0) },
    { name: "Other", value: Number(exp.other || 0) },
  ].filter(item => item.value > 0);
  const COLORS = ['#66fcf1', '#45a29e', '#86efac', '#fca5a5', '#fbbf24', '#c5c6c7', '#3b82f6'];

  // Chart 3: Projected Savings Line Graph
  const lineData = [];
  let cum = userData.savedSoFar;
  const maxMonths = Math.min(12, Number(userData.goal.months));
  for(let i=1; i<=maxMonths; i++) {
    cum += Number(data.planner.monthlySavingsNeeded);
    lineData.push({ month: `Mo ${i}`, projected: cum });
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className={styles.dashboard}>
      <motion.div className={styles.welcomeHeader} variants={itemVariants} initial="hidden" animate="visible">
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div className={styles.avatar}>
            <User size={32} color="var(--accent-cyan)" />
          </div>
          <div>
            <h1>Dashboard</h1>
            <p className="text-gradient">Welcome back! Here's where you stand.</p>
          </div>
        </div>
        <button className="btn-primary" onClick={() => router.push("/track")}>
          Log Monthly Savings <ChevronRight size={18} />
        </button>
      </motion.div>

      <motion.div className={styles.grid} variants={containerVariants} initial="hidden" animate="visible">
        
        {/* Active Goal Progress Widget */}
        <motion.div variants={itemVariants} className={`glass-panel ${styles.goalCard}`}>
          <div className={styles.goalHeader}>
            <h3><Target size={20} className="text-gradient" /> Active Goal: {userData.goal.name}</h3>
            <span className={styles.badgeCount}><Medal size={16}/> {userData.badges.length} Badges</span>
          </div>
          <div className={styles.progressSection}>
             <div className={styles.progressStats}>
               <div>
                  <div style={{ fontSize: '0.9rem', color: '#a0aab2' }}>Total Saved</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#86efac' }}>₹{userData.savedSoFar}</div>
               </div>
               <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '0.9rem', color: '#a0aab2' }}>Remaining</div>
                  <div style={{ fontSize: '1.5rem', fontWeight: 700, color: '#fca5a5' }}>₹{remainingAmount}</div>
               </div>
             </div>
             <div className={styles.progressBarWrapper}>
                <div className={styles.progressBarFill} style={{ width: `${progressPercent}%` }}>
                  {progressPercent > 5 && <span className={styles.progressText}>{progressPercent}%</span>}
                </div>
             </div>
          </div>
        </motion.div>

        {/* Chart 1: Income vs Required BarChart */}
        <motion.div variants={itemVariants} className={`glass-panel ${styles.dashboardChartCard}`}>
           <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><BarChart3 size={18} className="text-gradient"/> Cash Flow Overview</h3>
           <div style={{ height: "200px", width: "100%", marginTop: '16px' }}>
             <ResponsiveContainer>
               <BarChart data={barData} layout="vertical" margin={{ left: 45, right: 20 }}>
                 <XAxis type="number" hide />
                 <YAxis type="category" dataKey="name" stroke="#a0aab2" fontSize={11} axisLine={false} tickLine={false} />
                 <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: '#1f2833', border: 'none', borderRadius: '8px' }} />
                 <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} />
               </BarChart>
             </ResponsiveContainer>
           </div>
        </motion.div>

        {/* Chart 2: Expenses PieChart */}
        <motion.div variants={itemVariants} className={`glass-panel ${styles.dashboardChartCard}`}>
           <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><PieIcon size={18} className="text-gradient"/> Expense Breakdown</h3>
           <div style={{ height: "200px", width: "100%", marginTop: '16px' }}>
             <ResponsiveContainer>
               <PieChart>
                 <Pie data={pieData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                   {pieData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                   ))}
                 </Pie>
                 <Tooltip contentStyle={{ backgroundColor: '#1f2833', border: 'none', borderRadius: '8px' }} />
               </PieChart>
             </ResponsiveContainer>
           </div>
        </motion.div>

        {/* Chart 3: Projected Savings LineGraph */}
        <motion.div variants={itemVariants} className={`glass-panel ${styles.dashboardChartCard}`}>
           <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={18} className="text-gradient"/> Savings Projection</h3>
           <div style={{ height: "200px", width: "100%", marginTop: '16px' }}>
             <ResponsiveContainer>
               <LineChart data={lineData} margin={{ left: 0, right: 20, top: 10, bottom: 0 }}>
                 <XAxis dataKey="month" stroke="#a0aab2" fontSize={11} tickLine={false} axisLine={false} />
                 <YAxis stroke="#a0aab2" fontSize={11} tickLine={false} axisLine={false} />
                 <Tooltip contentStyle={{ backgroundColor: '#1f2833', border: 'none', borderRadius: '8px' }} />
                 <Line type="monotone" dataKey="projected" stroke="#66fcf1" strokeWidth={3} dot={{ fill: '#66fcf1', r: 4 }} activeDot={{ r: 6 }} />
               </LineChart>
             </ResponsiveContainer>
           </div>
        </motion.div>

        {/* Gamification / Badges */}
        <motion.div variants={itemVariants} className={`glass-panel ${styles.badgesCard}`}>
           <h3>Unlocked Badges 🏆</h3>
           <div className={styles.badgeList}>
             {userData.badges.length > 0 ? userData.badges.map((b: string, i: number) => (
                <div key={i} className={styles.badgeItem}>
                  <Medal color="#fbbf24" size={24} />
                  <span>{b}</span>
                </div>
             )) : (
                <div className={styles.emptyState} style={{ padding: '0' }}>Hit your targets to unlock badges!</div>
             )}
           </div>
        </motion.div>

        {/* Income Booster AI Suggestion */}
        <motion.div variants={itemVariants} className={`glass-panel ${styles.incomeCard}`}>
           <h3><TrendingUp color="#66fcf1" /> AI Income Booster</h3>
           <p style={{ color: '#a0aab2', marginBottom: '12px' }}>Skill-based extra income ideas:</p>
           <ul className={styles.agentList}>
             {data.incomeBooster.suggestions.map((rec: string, idx: number) => (
               <li key={idx}>🚀 {rec}</li>
             ))}
           </ul>
        </motion.div>

      </motion.div>
    </div>
  );
}
