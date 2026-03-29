"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft, CheckCircle } from "lucide-react";
import styles from "./page.module.css";

export default function Onboarding() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const totalSteps = 4;
  
  const [formData, setFormData] = useState({
    income: "",
    expenses: {
      food: "",
      clothes: "",
      housing: "",
      education: "",
      transport: "",
      bills: "",
      other: ""
    },
    housingType: "Rent",
    goal: {
      name: "",
      amount: "",
      months: ""
    },
    skills: [] as string[]
  });

  const handleNext = () => setStep((s) => Math.min(s + 1, totalSteps));
  const handleBack = () => setStep((s) => Math.max(s - 1, 1));
  
  const handleExpenseChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      expenses: { ...prev.expenses, [field]: value }
    }));
  };

  const handleGoalChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      goal: { ...prev.goal, [field]: value }
    }));
  };

  const toggleSkill = (skill: string) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter((s) => s !== skill)
        : [...prev.skills, skill],
    }));
  };

  const calculateHealthScore = () => {
    const inc = Number(formData.income) || 0;
    const totalExp = Object.values(formData.expenses).reduce((acc, curr) => acc + Number(curr || 0), 0);
    
    if (inc === 0) return 0;
    
    // Better score if expenses are lower compared to income
    const savingsRatio = (inc - totalExp) / inc;
    let score = 50; 
    
    if (savingsRatio >= 0.3) score += 30;
    else if (savingsRatio >= 0.15) score += 20;
    else if (savingsRatio >= 0.05) score += 10;
    else if (savingsRatio < 0) score -= 30; // negative cash flow

    // Having skills boosts potential
    score += (formData.skills.length * 2);

    return Math.min(Math.max(score, 10), 100);
  };

  const handleSubmit = () => {
    const score = calculateHealthScore();
    const totalExp = Object.values(formData.expenses).reduce((acc, curr) => acc + Number(curr || 0), 0);
    const packagedData = {
      ...formData,
      totalExpenses: totalExp,
      healthScore: score
    };
    localStorage.setItem("userContext", JSON.stringify(packagedData));
    router.push("/dashboard");
  };

  const stepVariants = {
    initial: { x: 20, opacity: 0 },
    animate: { x: 0, opacity: 1 },
    exit: { x: -20, opacity: 0 }
  };

  return (
    <div className={styles.container}>
      <motion.div className={`glass-panel ${styles.formCard}`}>
        <div className={styles.progressHeader}>
          <span>Step {step} of {totalSteps}</span>
          <div className={styles.progressBar}>
            <div className={styles.progressFill} style={{ width: `${(step / totalSteps) * 100}%` }} />
          </div>
        </div>

        <motion.div
          key={step}
          variants={stepVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.3 }}
          className={styles.stepContent}
        >
          {step === 1 && (
            <>
              <h2>What is your Monthly Income?</h2>
              <p>Your total stable monthly earning from salaries or business.</p>
              <div className={styles.currencyInput}>
                <span>₹</span>
                <input
                  type="number"
                  className="input-glass"
                  placeholder="e.g., 25000"
                  value={formData.income}
                  onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                />
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2>Enter Your Monthly Expenses</h2>
              <p>Provide a rough estimate so we can find where you can save.</p>
              
              <div className={styles.expenseGrid}>
                <div className={styles.expenseInput}>
                  <label>Food 🍛</label>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.food} onChange={(e) => handleExpenseChange("food", e.target.value)} />
                </div>
                <div className={styles.expenseInput}>
                  <label>Clothes 👕</label>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.clothes} onChange={(e) => handleExpenseChange("clothes", e.target.value)} />
                </div>
                <div className={styles.expenseInput} style={{ gridColumn: '1 / -1' }}>
                  <label>House (Rent/EMI) 🏠</label>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}>
                    <button className={`${styles.typeBtn} ${formData.housingType === 'Rent' ? styles.typeActive : ''}`} onClick={() => setFormData({...formData, housingType: 'Rent'})}>Rent</button>
                    <button className={`${styles.typeBtn} ${formData.housingType === 'Own' ? styles.typeActive : ''}`} onClick={() => setFormData({...formData, housingType: 'Own'})}>Own / EMI</button>
                  </div>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.housing} onChange={(e) => handleExpenseChange("housing", e.target.value)} />
                </div>
                <div className={styles.expenseInput}>
                  <label>School/College 🎓</label>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.education} onChange={(e) => handleExpenseChange("education", e.target.value)} />
                </div>
                <div className={styles.expenseInput}>
                  <label>Transport 🚗</label>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.transport} onChange={(e) => handleExpenseChange("transport", e.target.value)} />
                </div>
                <div className={styles.expenseInput}>
                  <label>Bills (Mobile, Elec) 📱</label>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.bills} onChange={(e) => handleExpenseChange("bills", e.target.value)} />
                </div>
                <div className={styles.expenseInput}>
                  <label>Others</label>
                  <input type="number" className="input-glass" placeholder="₹" value={formData.expenses.other} onChange={(e) => handleExpenseChange("other", e.target.value)} />
                </div>
              </div>
            </>
          )}

          {step === 3 && (
            <>
              <h2>Set Your Main Goal</h2>
              <p>What are you intentionally saving money for right now?</p>
              <div style={{ background: 'rgba(102, 252, 241, 0.1)', border: '1px solid var(--accent-cyan)', padding: '12px', borderRadius: '8px', color: '#66fcf1', fontSize: '0.9rem', marginBottom: '16px' }}>
                💡 <strong>Tip:</strong> While you can create multiple goals later, focus on completing <strong>one primary goal first</strong> before starting others.
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div>
                  <label style={{ fontSize: '0.9rem', color: '#c5c6c7', marginBottom: '8px', display: 'block' }}>Goal Name</label>
                  <input
                    type="text"
                    className="input-glass"
                    placeholder="e.g., Pay school fees, Buy a bike"
                    value={formData.goal.name}
                    onChange={(e) => handleGoalChange("name", e.target.value)}
                  />
                </div>
                <div>
                  <label style={{ fontSize: '0.9rem', color: '#c5c6c7', marginBottom: '8px', display: 'block' }}>Required Amount</label>
                  <div className={styles.currencyInput}>
                    <span>₹</span>
                    <input
                      type="number"
                      className="input-glass"
                      placeholder="e.g., 50000"
                      value={formData.goal.amount}
                      onChange={(e) => handleGoalChange("amount", e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '0.9rem', color: '#c5c6c7', marginBottom: '8px', display: 'block' }}>Time to Achieve (in months)</label>
                  <input
                    type="number"
                    className="input-glass"
                    placeholder="e.g., 10"
                    value={formData.goal.months}
                    onChange={(e) => handleGoalChange("months", e.target.value)}
                  />
                </div>
              </div>
            </>
          )}

          {step === 4 && (
            <>
              <h2>Extra Income Generator</h2>
              <p>Your AI Mentor will suggest part-time jobs and businesses. Select your skills below!</p>
              <div className={styles.skillsGrid}>
                {["Cooking", "Writing", "Driving / Bike", "Designing", "Teaching", "Video Editing", "Photography", "Marketing"].map((skill) => (
                  <button
                    key={skill}
                    className={`${styles.skillBtn} ${formData.skills.includes(skill) ? styles.skillSelected : ""}`}
                    onClick={() => toggleSkill(skill)}
                  >
                    {skill}
                    {formData.skills.includes(skill) && <CheckCircle size={16} />}
                  </button>
                ))}
              </div>
            </>
          )}
        </motion.div>

        <div className={styles.actions}>
          {step > 1 && (
            <button className={`${styles.navBtn} btn-secondary`} onClick={handleBack}>
              <ArrowLeft size={18} /> Back
            </button>
          )}
          <div style={{ flex: 1 }}></div>
          {step < totalSteps ? (
            <button
              className="btn-primary"
              onClick={handleNext}
              disabled={
                (step === 1 && !formData.income) ||
                (step === 3 && (!formData.goal.name || !formData.goal.amount || !formData.goal.months))
              }
            >
              Continue <ArrowRight size={18} />
            </button>
          ) : (
            <button className="btn-primary" onClick={handleSubmit}>
              Create My AI Plan <ArrowRight size={18} />
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
