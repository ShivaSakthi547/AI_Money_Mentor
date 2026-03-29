import { NextResponse } from "next/server";
import { OpenAI } from "openai";

const apiKey = process.env.OPENAI_API_KEY;
const openai = apiKey ? new OpenAI({ apiKey }) : null;

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { income, expenses, housingType, goal, skills, totalExpenses, healthScore } = data;

    const systemPrompt = `
      You are an AI Money Mentor for everyday people in India.
      Act as a Multi-Agent system consisting of 4 agents:
      
      1. Financial Planner Agent: Calculates a monthly savings plan to reach their goal.
      2. Expense Analyzer Agent: Analyzes their specific spending (Food, Clothes, Housing=${housingType}, Education, Transport, Bills, Other) and suggests exact realistic reductions.
      3. Income Booster Agent: Mentors them on earning extra income strictly using their selected skills (${skills.length ? skills.join(", ") : "general skills"}). Suggest local part-time (e.g. bike taxi, delivery), freelance, or digital ideas.
      4. Risk & Validation Agent: Checks if saving ₹${goal.amount} in ${goal.months} months is realistic based on ₹${income} income and ₹${totalExpenses} expenses.

      Use VERY SIMPLE ENGLISH.
      
      Output ONLY valid JSON:
      {
        "planner": {
          "monthlySavingsNeeded": "amount in rupees (number)",
          "timeline": "time description e.g., '10 months'",
          "plan": "Simple 1-sentence roadmap"
        },
        "expenseAnalyzer": {
          "totalExpenses": "number",
          "reductionSuggestions": ["suggestion 1 (e.g., reduce ₹1000 from food)", "suggestion 2"]
        },
        "incomeBooster": {
          "suggestions": ["specific job idea 1", "idea 2", "idea 3"]
        },
        "risk": {
          "isRealistic": boolean,
          "warnings": ["warning 1"],
          "healthStatus": "Short message"
        }
      }
    `;

    if (!openai) {
      console.warn("NO OPENAI_API_KEY FOUND - USING MOCK MULTI-AGENT RESPONSE");
      
      const targetPerMonth = Math.ceil(Number(goal.amount) / Number(goal.months));
      const currentSurplus = Number(income) - Number(totalExpenses);
      
      let sideGigs = ["Start delivering via Swiggy/Zomato on weekends (₹3000-5000/mo)"];
      if (skills.includes("Writing")) sideGigs.push("Do freelance content writing online (₹5000/mo)");
      if (skills.includes("Cooking")) sideGigs.push("Sell homemade food/pickles online (₹4000/mo)");
      if (skills.includes("Driving / Bike")) sideGigs.push("Drive for Rapido or Ola Bike in your free time");
      if (skills.includes("Teaching")) sideGigs.push("Online tuition for local school students (₹6000/mo)");

      await new Promise(resolve => setTimeout(resolve, 2000));

      return NextResponse.json({
        planner: {
          monthlySavingsNeeded: targetPerMonth,
          timeline: `${goal.months} months`,
          plan: `Save ₹${targetPerMonth} every month towards your goal: ${goal.name}.`
        },
        expenseAnalyzer: {
          totalExpenses: totalExpenses,
          reductionSuggestions: [
            `Reduce ₹${Math.floor(Number(expenses.food || 0) * 0.15)} from Food by eating at home.`,
            `Save ₹${Math.floor(Number(expenses.clothes || 0) * 0.2)} from Clothes/Shopping this month.`
          ]
        },
        incomeBooster: {
          suggestions: sideGigs
        },
        risk: {
          isRealistic: currentSurplus >= targetPerMonth,
          warnings: currentSurplus < targetPerMonth 
            ? ["Your goal requires more savings than your current leftover income. You must reduce expenses or increase income!"] 
            : [],
          healthStatus: currentSurplus >= targetPerMonth ? "Looking solid! You can hit this target." : "Warning: Target is too aggressive for your current income."
        }
      });
    }

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: "Please generate my Multi-Agent financial plan." }
      ],
      response_format: { type: "json_object" }
    });

    const resultText = response.choices[0].message.content;
    const resultJson = JSON.parse(resultText || "{}");

    return NextResponse.json(resultJson);

  } catch (error) {
    console.error("Agent Error:", error);
    return NextResponse.json(
      { error: "Failed to generate AI plan." },
      { status: 500 }
    );
  }
}
