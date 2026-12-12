import {
  PiggyBank,
  TrendingUp,
  CreditCard,
  GraduationCap,
  Landmark,
  Receipt,
  Briefcase,
  House,
  ShieldCheck,
  Wallet,
  Calculator,
  FileText,
  Percent,
  Banknote,
  Coins,
  Umbrella,
  HeartPulse,
  Car,
  Baby,
  Rocket,
} from "lucide-react";
import type { BlogPost } from "../types";

export const batch1082: BlogPost[] = [
  {
    slug: "401k-explained-video-script",
    title: "401(k) Explained: A Video Script That Makes Retirement Click",
    excerpt:
      "Most Americans do not understand their 401(k) match, and that misunderstanding costs them free money. Here is a script that fixes it in four minutes.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "retirement", "us-market", "education"],
    readTime: "9 min read",
    accent: "#0f766e",
    icon: PiggyBank,
    content: [
      {
        paragraphs: [
          "The 401(k) is the most common retirement account in the United States, and it is also one of the most misunderstood. Surveys consistently find that a large share of employees do not know what their employer match is, which means they are leaving free money on the table every pay period.",
          "A good explainer video fixes this in four minutes. The script below is built for a personal finance channel, an HR onboarding video, or a credit union's education page.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Define the match with a concrete dollar example.",
          "Explain pre-tax versus Roth contributions.",
          "Show the 2026 contribution limit and the catch-up rule.",
          "End with one action: \"check your contribution rate today.\"",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If your employer offers a 401(k) match, they are offering you free money. Here is how it works.\"",
          "\"Say you earn $60,000 a year and your employer matches 50 percent of your contributions up to 6 percent of your salary. If you contribute 6 percent, that is $3,600 from you and $1,800 from them. If you contribute 3 percent, you get $900 from them. The difference is $900 a year, every year, for as long as you work there.\"",
          "\"Contributions come out of your paycheck before federal income tax, which lowers your taxable income today. A Roth 401(k) works the other way: you pay tax now and withdrawals are tax-free in retirement.\"",
          "\"For 2026, the employee contribution limit is set by the IRS and adjusted annually. If you are 50 or older, you can contribute an additional catch-up amount.\"",
          "\"One action: log into your plan today and check your contribution rate. If it is below the match, raise it. Call your plan administrator if you are not sure what the match is.\"",
        ],
      },
      {
        heading: "Why the dollar example matters",
        paragraphs: [
          "Percentages are abstract. \"6 percent of $60,000\" means nothing to most viewers, but \"$1,800 a year from your employer\" is concrete. Every finance explainer should convert percentages into dollars for a median salary.",
        ],
      },
      {
        heading: "Compliance notes",
        paragraphs: [
          "If you are publishing as a financial professional, include a disclaimer that this is educational and not individualized advice. Do not recommend specific funds or allocations without a registered investment adviser relationship.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Promising a specific retirement balance.",
          "Ignoring fees, which compound against the saver.",
          "Using outdated contribution limits.",
        ],
      },
    ],
  },
  {
    slug: "roth-ira-vs-traditional-ira-video",
    title: "Roth IRA vs Traditional IRA: The Script That Settles the Debate",
    excerpt:
      "The Roth versus traditional decision comes down to one question: will your tax rate be higher now or in retirement? Here is how to explain it clearly.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "retirement", "us-market", "education"],
    readTime: "8 min read",
    accent: "#7c3aed",
    icon: TrendingUp,
    content: [
      {
        paragraphs: [
          "Roth and traditional IRAs are the two most common individual retirement accounts in the US, and the choice between them is one of the few personal finance decisions that genuinely depends on your situation. A video that explains the trade-off honestly will earn trust and rank for a high-intent query.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Traditional: tax deduction now, taxed withdrawals later.",
          "Roth: no deduction now, tax-free withdrawals later.",
          "The deciding factor is your tax bracket now versus in retirement.",
          "Mention the income limits for Roth contributions.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"A traditional IRA gives you a tax deduction today. You put in $7,000, you deduct $7,000 from your taxable income, and you pay tax when you withdraw in retirement.\"",
          "\"A Roth IRA gives you no deduction today. You put in $7,000 after tax, and every dollar of growth and withdrawal is tax-free in retirement.\"",
          "\"So which is better? If you are in a high tax bracket now and expect a lower one in retirement, traditional usually wins. If you are early in your career, in a low bracket, and expect taxes to rise, Roth usually wins.\"",
          "\"There are income limits on Roth contributions, and they change. Check the current IRS limits before you contribute. And if you are self-employed, a SEP IRA or Solo 401(k) may fit better.\"",
        ],
      },
      {
        heading: "The conversion angle",
        paragraphs: [
          "Roth conversions are a popular follow-up query. A short segment on converting in a low-income year, and the tax bill that comes with it, captures a large secondary audience.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Declaring one account universally better.",
          "Ignoring the five-year rule on Roth withdrawals.",
          "Forgetting required minimum distributions on traditional accounts.",
        ],
      },
    ],
  },
  {
    slug: "credit-score-explained-video-script",
    title: "Credit Score Explained: A Script for the FICO Breakdown",
    excerpt:
      "Your credit score is built from five factors with different weights. A video that explains them in order of impact gives viewers something they can act on today.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "credit", "us-market", "education"],
    readTime: "8 min read",
    accent: "#dc2626",
    icon: CreditCard,
    content: [
      {
        paragraphs: [
          "Credit scores decide the interest rate on a car loan, a mortgage, and sometimes a rental application. Yet most Americans cannot name the five factors that make up a FICO score. That gap is a perfect topic for an explainer video.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Payment history is the largest factor at about 35 percent.",
          "Credit utilization is second at about 30 percent.",
          "Length of history, new credit, and credit mix make up the rest.",
          "Give one action per factor.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Your FICO score is a number between 300 and 850, and it is built from five factors.\"",
          "\"Payment history is about 35 percent. One missed payment can drop a score by 50 to 100 points, and it stays on your report for seven years.\"",
          "\"Credit utilization is about 30 percent. That is how much of your available credit you are using. If you have a $10,000 limit and carry a $3,000 balance, your utilization is 30 percent. Under 30 percent is the common target, and under 10 percent is better.\"",
          "\"Length of credit history is about 15 percent, so keep your oldest card open even if you rarely use it.\"",
          "\"New credit is about 10 percent. Every hard inquiry can cost a few points, so do not open five cards in one month.\"",
          "\"Credit mix is about 10 percent. A mix of revolving and installment credit helps, but do not take on debt just to diversify.\"",
          "\"One action: pull your free reports from AnnualCreditReport.com and check for errors. Disputing a wrong entry is free.\"",
        ],
      },
      {
        heading: "Why the action matters",
        paragraphs: [
          "Explainer videos that end with a concrete, free action convert better than ones that end with a summary. Checking a free credit report is the lowest-friction first step.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Promising a specific score increase.",
          "Recommending credit repair companies that charge upfront fees.",
          "Confusing VantageScore with FICO.",
        ],
      },
    ],
  },
  {
    slug: "student-loan-repayment-explained",
    title: "Student Loan Repayment Explained: A Video Script for Borrowers",
    excerpt:
      "Federal student loan repayment has multiple plans with very different outcomes. A script that compares them in dollars helps borrowers choose.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "student-loans", "us-market", "education"],
    readTime: "9 min read",
    accent: "#1d4ed8",
    icon: GraduationCap,
    content: [
      {
        paragraphs: [
          "Federal student loan borrowers in the US have several repayment plans, and the difference between them can be tens of thousands of dollars over the life of the loan. Most borrowers default to the standard plan without comparing.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Compare standard, graduated, and income-driven plans.",
          "Explain forgiveness timelines in years.",
          "Show a monthly payment in dollars.",
          "Point borrowers to StudentAid.gov, the official source.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If you have federal student loans, you have more than one repayment option, and the default is not always the cheapest.\"",
          "\"The standard plan spreads your balance over ten years with a fixed payment. It costs the least in total interest, but the payment is the highest.\"",
          "\"Income-driven plans cap your payment at a percentage of your discretionary income. If you earn $45,000, your payment might be $150 a month instead of $400. The trade-off is a longer repayment period and more interest.\"",
          "\"Some income-driven plans offer forgiveness after 20 or 25 years of qualifying payments. Public Service Loan Forgiveness can forgive the balance after 10 years if you work for a qualifying employer.\"",
          "\"One action: log into StudentAid.gov, find your loan servicer, and use the loan simulator to compare plans with your real numbers.\"",
        ],
      },
      {
        heading: "Why the official source matters",
        paragraphs: [
          "Student loan scams are rampant. Always direct viewers to StudentAid.gov and their servicer, and never to a third party that charges for a free application.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Promising forgiveness without stating eligibility.",
          "Quoting rules that changed after recent legislation.",
          "Recommending refinancing federal loans without explaining lost protections.",
        ],
      },
    ],
  },
  {
    slug: "budgeting-50-30-20-rule-video",
    title: "The 50/30/20 Budget Rule: A Video Script With Real Numbers",
    excerpt:
      "The 50/30/20 rule is simple, but most videos never show what it looks like on a real US salary. This script does the math for three income levels.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "budgeting", "us-market", "education"],
    readTime: "7 min read",
    accent: "#16a34a",
    icon: Wallet,
    content: [
      {
        paragraphs: [
          "The 50/30/20 rule splits after-tax income into needs, wants, and savings. It is easy to explain and easy to remember, which makes it one of the most searched budgeting topics in the US. The videos that perform best show the numbers on real salaries.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "50 percent needs, 30 percent wants, 20 percent savings and debt.",
          "Use after-tax income, not gross.",
          "Show three salary examples.",
          "Acknowledge that high-cost cities break the rule.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"The 50/30/20 rule splits your take-home pay into three buckets: 50 percent for needs, 30 percent for wants, and 20 percent for savings and debt payoff.\"",
          "\"If you take home $4,000 a month, that is $2,000 for rent, groceries, utilities, insurance, and minimum debt payments. $1,200 for dining out, subscriptions, and travel. $800 for savings, investing, and extra debt payments.\"",
          "\"If you take home $2,500, it is $1,250, $750, and $500.\"",
          "\"The rule breaks down in expensive cities. If rent alone is 50 percent of your take-home pay in San Francisco or New York, you cannot hit 50/30/20 without cutting somewhere else. In that case, aim for 60/20/20 or 70/20/10 and protect the savings bucket first.\"",
        ],
      },
      {
        heading: "Why after-tax income",
        paragraphs: [
          "A common mistake is applying the rule to gross salary. The percentages only work on take-home pay, because taxes and pre-tax deductions are already gone.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Presenting the rule as universal.",
          "Ignoring debt minimums in the needs bucket.",
          "Shaming viewers whose rent exceeds 50 percent.",
        ],
      },
    ],
  },
  {
    slug: "llc-vs-sole-proprietor-video",
    title: "LLC vs Sole Proprietor: A Video Script for New US Business Owners",
    excerpt:
      "The LLC decision is about liability, taxes, and paperwork. A script that explains all three in plain English helps new owners choose correctly.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["business", "llc", "us-market", "tax"],
    readTime: "8 min read",
    accent: "#0891b2",
    icon: Briefcase,
    content: [
      {
        paragraphs: [
          "Millions of Americans start side businesses every year, and one of the first decisions is whether to form an LLC. The answer depends on liability exposure, revenue, and how much paperwork the owner wants to handle.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "A sole proprietorship is the default and requires no filing.",
          "An LLC separates personal and business liability.",
          "An LLC does not change federal income tax by default.",
          "State filing fees vary widely.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If you start a business and do nothing, you are a sole proprietor. You file a Schedule C with your personal tax return, and you are personally liable for business debts and lawsuits.\"",
          "\"An LLC creates a separate legal entity. If someone sues the business, your personal assets are generally protected, with exceptions for personal guarantees and fraud.\"",
          "\"Here is the part most people miss: a single-member LLC is taxed the same as a sole proprietor by default. You still file Schedule C. The LLC is about liability, not tax savings.\"",
          "\"Filing fees vary by state. Wyoming is around $100, California is $70 plus an $800 annual franchise tax, and New York requires publication in a newspaper. Check your state's secretary of state website.\"",
          "\"If you are testing an idea with no inventory and no employees, a sole proprietorship may be fine. If you sign contracts, handle client money, or sell physical products, an LLC is usually worth the fee.\"",
        ],
      },
      {
        heading: "The S-corp follow-up",
        paragraphs: [
          "Once an LLC earns enough, an S-corp election can reduce self-employment tax. That is a separate decision and should be a separate video, because it adds payroll and filing obligations.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Promising tax savings from an LLC alone.",
          "Giving state-specific advice without naming the state.",
          "Ignoring annual report fees.",
        ],
      },
    ],
  },
  {
    slug: "1099-vs-w2-explained-video",
    title: "1099 vs W-2: A Video Script for Freelancers and Gig Workers",
    excerpt:
      "The difference between a 1099 and a W-2 is not just paperwork. It changes your taxes, your benefits, and your take-home pay.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "tax", "freelance", "us-market"],
    readTime: "8 min read",
    accent: "#b45309",
    icon: Receipt,
    content: [
      {
        paragraphs: [
          "The gig economy has made 1099 income common, but many new freelancers do not realize that self-employment tax is roughly double the employee share of payroll tax. A clear comparison video prevents a painful April surprise.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "W-2 employees split payroll tax with the employer.",
          "1099 workers pay both halves, about 15.3 percent.",
          "1099 workers can deduct business expenses.",
          "Quarterly estimated taxes are required.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If you get a W-2, your employer withholds income tax and pays half of your Social Security and Medicare tax. You pay the other half, about 7.65 percent.\"",
          "\"If you get a 1099, you are self-employed. You pay both halves, about 15.3 percent, plus income tax. On $50,000 of net profit, that is roughly $7,650 in self-employment tax alone.\"",
          "\"The upside is deductions. You can deduct a home office, business mileage, software, equipment, and health insurance premiums. Those deductions reduce both income tax and self-employment tax.\"",
          "\"You also have to pay quarterly estimated taxes. If you owe more than $1,000 for the year, the IRS expects payments in April, June, September, and January.\"",
        ],
      },
      {
        heading: "The misclassification angle",
        paragraphs: [
          "Some employers misclassify employees as 1099 to avoid payroll taxes. A short segment on the IRS common-law test, and how to report misclassification, captures a high-intent audience.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Telling viewers to deduct things that are not business expenses.",
          "Ignoring state income tax.",
          "Promising a specific refund.",
        ],
      },
    ],
  },
  {
    slug: "quarterly-taxes-freelancer-guide",
    title: "Quarterly Taxes for Freelancers: A Video Script That Prevents Penalties",
    excerpt:
      "Missing quarterly estimated taxes triggers an underpayment penalty. A script that explains the safe harbor rules helps freelancers avoid it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "tax", "freelance", "us-market"],
    readTime: "8 min read",
    accent: "#7f1d1d",
    icon: Calculator,
    content: [
      {
        paragraphs: [
          "Freelancers who do not pay quarterly estimated taxes often discover the problem in April, when they owe a lump sum plus an underpayment penalty. A short explainer on the safe harbor rules prevents that.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Due dates are April 15, June 15, September 15, and January 15.",
          "Safe harbor: pay 90 percent of this year's tax or 100 percent of last year's.",
          "High earners need 110 percent of last year's tax.",
          "Use Form 1040-ES to calculate.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If you are self-employed and expect to owe $1,000 or more in tax, the IRS wants quarterly payments, not one payment in April.\"",
          "\"The due dates are April 15, June 15, September 15, and January 15 of the following year.\"",
          "\"There is a safe harbor that avoids the penalty. If you pay at least 90 percent of this year's tax, or 100 percent of last year's tax, you are covered. If your prior-year income was over $150,000, the second number becomes 110 percent.\"",
          "\"The easiest method for most freelancers is to divide last year's total tax by four and pay that each quarter. If this year is much better, you may owe more in April, but you will not get a penalty.\"",
          "\"Set aside 25 to 30 percent of every payment you receive into a separate savings account. That is the simplest system that works.\"",
        ],
      },
      {
        heading: "Why the separate account",
        paragraphs: [
          "The behavioral fix matters more than the tax rule. Freelancers who move a fixed percentage into a tax account on every deposit almost never have a cash-flow problem in April.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Giving a specific tax rate as universal.",
          "Ignoring state estimated taxes.",
          "Recommending skipping payments to keep cash.",
        ],
      },
    ],
  },
  {
    slug: "home-buying-process-explained-video",
    title: "The US Home Buying Process: A Video Script From Pre-Approval to Closing",
    excerpt:
      "First-time buyers are overwhelmed by a process with a dozen steps. A script that walks the timeline in order removes the fear that stops them from starting.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["real-estate", "mortgage", "us-market", "education"],
    readTime: "9 min read",
    accent: "#c2410c",
    icon: House,
    content: [
      {
        paragraphs: [
          "Buying a first home in the US involves pre-approval, house hunting, an offer, inspection, appraisal, underwriting, and closing. Each step has its own vocabulary, and the vocabulary is what intimidates first-time buyers.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Pre-approval comes before house hunting.",
          "An offer is not a contract until both parties sign.",
          "Inspection and appraisal are separate steps.",
          "Closing costs are typically 2 to 5 percent of the price.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Buying your first home starts before you look at a single listing. Step one is pre-approval. A lender reviews your income, credit, and savings and tells you how much you can borrow. That letter is what makes a seller take your offer seriously.\"",
          "\"Step two is the search. Your agent shows homes in your budget, and you compare not just the house but the commute, the schools, and the property taxes.\"",
          "\"Step three is the offer. You submit a price, an earnest money deposit, and contingencies. Contingencies are conditions that let you walk away, like a failed inspection or a low appraisal.\"",
          "\"Step four is inspection and appraisal. An inspector looks for problems, and the lender's appraiser confirms the home is worth the loan amount.\"",
          "\"Step five is underwriting and closing. The lender verifies everything, and at closing you sign the paperwork and pay closing costs, usually 2 to 5 percent of the purchase price.\"",
        ],
      },
      {
        heading: "Why the timeline matters",
        paragraphs: [
          "Most first-time buyers quit at pre-approval because they are afraid of being rejected. Naming the step and explaining that it is routine reduces that fear.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Promising a specific interest rate.",
          "Ignoring closing costs in the budget.",
          "Skipping the inspection contingency to win a bid.",
        ],
      },
    ],
  },
  {
    slug: "renters-insurance-explained-video",
    title: "Renters Insurance Explained: A Video Script for First-Time Renters",
    excerpt:
      "Most renters do not have renters insurance, and most landlords require it. A short script explains what it covers and what it does not.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["insurance", "renting", "us-market", "education"],
    readTime: "7 min read",
    accent: "#4338ca",
    icon: ShieldCheck,
    content: [
      {
        paragraphs: [
          "Renters insurance is cheap, usually $15 to $30 a month, and covers personal property, liability, and loss of use. Yet a large share of US renters do not carry it, often because they assume the landlord's policy covers them.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "The landlord's policy covers the building, not your belongings.",
          "Personal property, liability, and loss of use are the three main coverages.",
          "Replacement cost is better than actual cash value.",
          "Flood damage is usually excluded.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Your landlord has insurance, but it covers the building, not your stuff. If the building burns down, their policy rebuilds the walls. Yours replaces your laptop, your clothes, and your furniture.\"",
          "\"Renters insurance has three main parts. Personal property covers your belongings. Liability covers injuries or damage you cause to others. Loss of use pays for a hotel or temporary housing if your unit becomes uninhabitable.\"",
          "\"Choose replacement cost coverage, not actual cash value. Actual cash value pays what your five-year-old laptop is worth today, which is almost nothing.\"",
          "\"One thing to know: standard renters policies exclude flood damage. If you live in a flood zone, you need separate flood coverage.\"",
        ],
      },
      {
        heading: "The landlord requirement",
        paragraphs: [
          "Many leases require renters insurance. A short segment on how to prove coverage, usually by adding the landlord as an interested party, answers a common question.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Saying renters insurance covers everything.",
          "Ignoring deductibles.",
          "Forgetting jewelry and electronics sublimits.",
        ],
      },
    ],
  },
  {
    slug: "health-insurance-deductible-explained",
    title: "Health Insurance Deductibles Explained: A Video Script for Open Enrollment",
    excerpt:
      "Deductible, copay, coinsurance, out-of-pocket maximum. These four terms decide what you actually pay, and most people cannot define them.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["insurance", "healthcare", "us-market", "education"],
    readTime: "8 min read",
    accent: "#be123c",
    icon: HeartPulse,
    content: [
      {
        paragraphs: [
          "Open enrollment is the one time each year when millions of Americans choose a health plan, and the decision usually comes down to four numbers they do not fully understand.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Deductible: what you pay before insurance starts.",
          "Copay: a fixed amount per visit.",
          "Coinsurance: your share after the deductible.",
          "Out-of-pocket maximum: the ceiling for the year.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Your deductible is the amount you pay for covered care before your insurance starts paying. If your deductible is $2,000, you pay the first $2,000 of covered medical bills yourself.\"",
          "\"A copay is a fixed amount, like $30 for a doctor visit. Copays often apply before the deductible is met, depending on the plan.\"",
          "\"Coinsurance is your share after the deductible. If your plan pays 80 percent and you pay 20 percent, a $1,000 bill after the deductible costs you $200.\"",
          "\"The out-of-pocket maximum is the most you will pay in a year for covered care. After you hit it, the plan pays 100 percent of covered services. This is the number that protects you from a medical bankruptcy.\"",
          "\"When comparing plans, look at the premium plus the out-of-pocket maximum. A cheap premium with a $9,000 out-of-pocket maximum can cost more than a higher premium with a $4,000 maximum if you have a bad year.\"",
        ],
      },
      {
        heading: "The HSA angle",
        paragraphs: [
          "High-deductible plans often pair with a health savings account, which has triple tax advantages. That is a natural follow-up video and a high-intent query.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Giving plan-specific advice without the plan documents.",
          "Ignoring networks and out-of-network costs.",
          "Forgetting that premiums are separate from out-of-pocket costs.",
        ],
      },
    ],
  },
  {
    slug: "car-buying-negotiation-script",
    title: "Car Buying Negotiation: A Video Script for the Out-the-Door Price",
    excerpt:
      "Dealers negotiate on monthly payment. Buyers who negotiate on the out-the-door price save thousands. Here is the script that does it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "auto", "us-market", "education"],
    readTime: "8 min read",
    accent: "#0e7490",
    icon: Car,
    content: [
      {
        paragraphs: [
          "The single most expensive mistake in US car buying is negotiating the monthly payment instead of the total price. A dealer can lower a payment by stretching the loan term, which costs the buyer far more in interest.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Always negotiate the out-the-door price.",
          "Get financing pre-approval before you walk in.",
          "Separate the trade-in from the purchase.",
          "Say no to add-ons in the finance office.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"When you walk into a dealership, the first question is usually what monthly payment you want. Do not answer that. Say: I am negotiating the out-the-door price, not the payment.\"",
          "\"The out-the-door price is the vehicle price plus tax, title, registration, and dealer fees. Ask for it in writing before you discuss anything else.\"",
          "\"Get pre-approved by your bank or credit union first. Then the dealer has to beat a real number, not guess at your credit.\"",
          "\"Keep your trade-in separate. Negotiate the new car price first, then ask what they will pay for your trade. Bundling them lets the dealer hide a low trade value in a high car price.\"",
          "\"In the finance office, you will be offered paint protection, extended warranties, and gap insurance. You can decline all of them, and you can buy gap insurance from your own insurer for less.\"",
        ],
      },
      {
        heading: "Why the written price",
        paragraphs: [
          "Verbal numbers change between the sales floor and the finance office. A written out-the-door price is the only number that holds.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Negotiating on monthly payment.",
          "Discussing trade-in before the car price.",
          "Signing anything before the numbers are final.",
        ],
      },
    ],
  },
  {
    slug: "emergency-fund-how-much-video",
    title: "How Big Should Your Emergency Fund Be? A Video Script With Real Numbers",
    excerpt:
      "Three to six months is the standard answer, but the right number depends on your job, your debt, and your household. Here is how to calculate it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "savings", "us-market", "education"],
    readTime: "7 min read",
    accent: "#15803d",
    icon: Umbrella,
    content: [
      {
        paragraphs: [
          "The standard advice is three to six months of expenses, but that range is too wide to be useful. A freelancer with variable income and a homeowner with a 20-year-old roof need a very different buffer than a tenured teacher.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Base the fund on expenses, not income.",
          "Three months for stable dual-income households.",
          "Six to twelve months for freelancers and single earners.",
          "Keep it in a high-yield savings account.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"An emergency fund is not three to six months of income. It is three to six months of expenses. If you take home $5,000 a month but spend $3,500, your fund is based on $3,500.\"",
          "\"Three months is enough if you have a stable job, two incomes, and no dependents. Six months is the safer target for a single earner or a homeowner with an older house.\"",
          "\"If you are self-employed or your income is commission-based, aim for nine to twelve months. Your income can drop to zero without warning, and that is exactly what the fund is for.\"",
          "\"Keep it in a high-yield savings account, not a checking account and not the stock market. You need it to be there the day the transmission fails.\"",
        ],
      },
      {
        heading: "The order of operations",
        paragraphs: [
          "A common question is whether to build the fund before paying off debt. The usual answer is a starter fund of $1,000 first, then high-interest debt, then the full fund.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Basing the fund on gross income.",
          "Investing the emergency fund.",
          "Counting a credit card as an emergency fund.",
        ],
      },
    ],
  },
  {
    slug: "side-hustle-taxes-video-script",
    title: "Side Hustle Taxes: A Video Script for Gig Workers and Creators",
    excerpt:
      "A side hustle that earns $8,000 can trigger self-employment tax, quarterly payments, and a filing requirement. Here is what to track.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "tax", "side-hustle", "us-market"],
    readTime: "8 min read",
    accent: "#a21caf",
    icon: Banknote,
    content: [
      {
        paragraphs: [
          "Millions of Americans earn side income from gig apps, Etsy, YouTube, or freelance work. Many do not realize that income is taxable even if no 1099 arrives, and that the self-employment tax threshold is low.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "All side income is taxable, even without a 1099.",
          "Self-employment tax kicks in above $400 of net profit.",
          "Track mileage and expenses from day one.",
          "A separate bank account simplifies everything.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If you earn money from a side hustle, the IRS considers it self-employment income. That is true whether you get a 1099 or not. A $50 Venmo payment for a freelance job is taxable.\"",
          "\"If your net profit is $400 or more, you owe self-employment tax, which is about 15.3 percent. That is on top of income tax.\"",
          "\"The good news is deductions. If you drive for a gig app, you can deduct the standard mileage rate or actual expenses. If you sell crafts, you can deduct materials, shipping, and platform fees. If you make videos, you can deduct cameras, software, and a portion of your internet.\"",
          "\"Open a separate bank account for the side hustle today. Every business expense comes out of it, and every payment goes in. In April, the statement is your record.\"",
        ],
      },
      {
        heading: "The hobby rule",
        paragraphs: [
          "The IRS distinguishes a business from a hobby. A hobby cannot deduct expenses below the standard deduction, while a business can. Showing profit intent, with records and a business plan, matters.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Assuming cash payments are untraceable.",
          "Deducting personal expenses.",
          "Waiting until April to organize records.",
        ],
      },
    ],
  },
  {
    slug: "how-to-read-pay-stub-video",
    title: "How to Read a Pay Stub: A Video Script for US Employees",
    excerpt:
      "Most employees cannot explain the difference between gross pay, net pay, and the deductions in between. A short script fixes that.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "tax", "us-market", "education"],
    readTime: "7 min read",
    accent: "#0369a1",
    icon: FileText,
    content: [
      {
        paragraphs: [
          "A pay stub is the most-read financial document in the US and one of the least understood. Employees see a gross number and a smaller net number and rarely check the lines in between.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Gross pay is before deductions.",
          "Federal and state income tax are withheld separately.",
          "FICA is Social Security and Medicare.",
          "Pre-tax deductions lower taxable income.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Your gross pay is what you earned before anything is taken out. Your net pay is what actually hits your bank account.\"",
          "\"The first deductions are federal income tax and state income tax. The amount depends on the W-4 you filled out, not on a fixed rate.\"",
          "\"FICA is Social Security and Medicare. You pay 6.2 percent for Social Security up to the wage base limit, and 1.45 percent for Medicare with no limit.\"",
          "\"Pre-tax deductions come out before income tax. A 401(k) contribution or a health insurance premium lowers your taxable income, which is why they are called pre-tax.\"",
          "\"Check your stub every pay period. Errors in hours, overtime, or deductions are common, and they are much easier to fix in the same month.\"",
        ],
      },
      {
        heading: "The W-4 angle",
        paragraphs: [
          "A large refund or a large bill in April usually traces back to a W-4 that is wrong. A follow-up video on adjusting withholding captures a high-intent audience.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Confusing FICA with income tax.",
          "Ignoring state and local taxes.",
          "Assuming a big refund is a good thing.",
        ],
      },
    ],
  },
  {
    slug: "college-savings-529-plan-video",
    title: "529 College Savings Plans: A Video Script for Parents",
    excerpt:
      "A 529 plan grows tax-free for education, but the rules on qualified expenses and penalties confuse most parents. Here is the clear version.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["personal-finance", "education", "us-market", "savings"],
    readTime: "8 min read",
    accent: "#4f46e5",
    icon: Coins,
    content: [
      {
        paragraphs: [
          "College costs in the US have risen far faster than inflation, and a 529 plan is the most common tax-advantaged way to save. The rules around qualified expenses and non-qualified withdrawals are where parents get stuck.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Contributions are after-tax, growth and withdrawals are tax-free.",
          "Qualified expenses include tuition, fees, books, and room and board.",
          "Non-qualified withdrawals are taxed plus a 10 percent penalty.",
          "Some states offer a state tax deduction.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"A 529 plan is a state-sponsored investment account for education. You put in after-tax money, it grows tax-free, and withdrawals for qualified expenses are tax-free.\"",
          "\"Qualified expenses include tuition, fees, books, supplies, and room and board if the student is enrolled at least half-time. Computers and internet can qualify too.\"",
          "\"If you withdraw for something else, the earnings are taxed as income plus a 10 percent penalty. The contribution portion comes out tax-free, so you only lose on the growth.\"",
          "\"Many states offer a state income tax deduction for contributions to their own plan. Check your state before choosing a plan, because the in-state deduction can be worth more than a lower fee elsewhere.\"",
        ],
      },
      {
        heading: "The leftover money question",
        paragraphs: [
          "Recent rules allow unused 529 funds to roll into a Roth IRA for the beneficiary, with limits. That answers the biggest objection to 529 plans and deserves its own segment.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Promising a specific college cost.",
          "Ignoring fees in the plan.",
          "Forgetting the state deduction.",
        ],
      },
    ],
  },
  {
    slug: "freelance-rate-setting-video",
    title: "How to Set Your Freelance Rate: A Video Script With the Math",
    excerpt:
      "Most freelancers price by what feels fair and then discover they are earning below minimum wage. Here is the calculation that fixes it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["freelance", "business", "us-market", "pricing"],
    readTime: "8 min read",
    accent: "#0f172a",
    icon: Percent,
    content: [
      {
        paragraphs: [
          "Freelancers in the US often set rates by looking at what others charge, which produces a race to the bottom. The better method starts with the income you need and works backward through billable hours.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Start with target annual income, not market rates.",
          "Divide by realistic billable hours, usually 1,000 to 1,200 a year.",
          "Add self-employment tax, health insurance, and overhead.",
          "Raise rates on existing clients before new ones.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Most freelancers set rates by guessing. Here is the math instead.\"",
          "\"Start with the take-home income you need. Say $70,000. Add self-employment tax at about 15 percent, health insurance at $8,000, and business expenses at $5,000. That is roughly $93,500 in revenue you need.\"",
          "\"Now divide by billable hours. A full-time freelancer bills 1,000 to 1,200 hours a year, not 2,080, because the rest goes to sales, admin, and time off. At 1,100 hours, your rate is about $85 an hour.\"",
          "\"If you charge $50 an hour, you are earning roughly $55,000 before taxes and expenses. That is the number most freelancers miss.\"",
          "\"When you raise rates, start with new clients. Existing clients get a notice and a date, not an apology.\"",
        ],
      },
      {
        heading: "The value pricing angle",
        paragraphs: [
          "Hourly pricing punishes efficiency. A follow-up video on project and value-based pricing captures freelancers who are ready to move up.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Pricing below cost to win clients.",
          "Ignoring unpaid admin time.",
          "Raising rates without notice.",
        ],
      },
    ],
  },
  {
    slug: "salary-negotiation-script-us",
    title: "Salary Negotiation: A Video Script for US Job Offers",
    excerpt:
      "Most candidates accept the first offer. A script that asks for a number, cites market data, and stays collaborative wins thousands of dollars.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["career", "salary", "us-market", "negotiation"],
    readTime: "8 min read",
    accent: "#1e40af",
    icon: Briefcase,
    content: [
      {
        paragraphs: [
          "Salary negotiation in the US is expected, and employers usually build room into the first offer. Candidates who do not ask leave money on the table that compounds for the rest of their career.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Never give a number first if you can avoid it.",
          "Cite market data, not personal needs.",
          "Negotiate the whole package, not just base.",
          "Get the final offer in writing.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"When asked for your salary expectations, say: I would like to understand the full scope of the role first. What range has been budgeted for this position?\"",
          "\"When the offer arrives, do not accept on the call. Say: Thank you. I am excited about the role. Can I have until Friday to review the full package?\"",
          "\"Then make one clear ask: Based on the market data for this role in this city, I was expecting a base closer to $X. Is there flexibility?\"",
          "\"Cite data, not need. Saying you have a mortgage does not move an employer. Saying the market range for this title is $95,000 to $110,000 does.\"",
          "\"If base is capped, ask about signing bonus, remote flexibility, extra vacation, or an early review. Those are often easier to approve than base.\"",
        ],
      },
      {
        heading: "The written offer",
        paragraphs: [
          "Verbal promises about bonuses or reviews disappear. Ask for the final offer in writing before you resign from your current job.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Accepting on the spot.",
          "Making it personal.",
          "Negotiating after you have started.",
        ],
      },
    ],
  },
  {
    slug: "resume-video-portfolio-us",
    title: "Resume Video Portfolios: When a Video Helps a US Job Application",
    excerpt:
      "A video resume can help in sales, media, and customer-facing roles, and hurt in finance and law. Here is when to send one and how to script it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["career", "resume", "us-market", "video"],
    readTime: "7 min read",
    accent: "#7e22ce",
    icon: Rocket,
    content: [
      {
        paragraphs: [
          "Video resumes are popular advice and often bad advice. In some US roles they are a strong differentiator; in others they get a candidate filtered out for not following instructions.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Use video for sales, media, customer success, and creative roles.",
          "Skip it for finance, law, and roles that ask for a PDF only.",
          "Keep it under 90 seconds.",
          "Lead with a result, not a biography.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"Hi, I am [name]. In my last role I grew a mid-market sales territory from $1.2 million to $2.8 million in 18 months. Here is how I did it.\"",
          "\"I rebuilt the outbound sequence around a single use case, trained the SDR team on it, and cut the sales cycle from 74 days to 51. I can walk you through the numbers in an interview.\"",
          "\"I am based in Austin and looking for a senior account executive role in SaaS. My resume and case study are attached.\"",
        ],
      },
      {
        heading: "Production rules",
        paragraphs: [
          "Shoot against a plain wall with window light, use a wired microphone or a phone close to your face, and keep the camera at eye level. A clean 60-second video beats a polished 4-minute one every time.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Sending video when the application says no attachments.",
          "Reading a script on camera.",
          "Listing responsibilities instead of results.",
        ],
      },
    ],
  },
  {
    slug: "small-business-video-ads-budget",
    title: "Small Business Video Ad Budget: What $500 a Month Actually Buys",
    excerpt:
      "Most small US businesses either spend too little to learn anything or too much before testing. Here is a budget that produces data.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["business", "advertising", "us-market", "budget"],
    readTime: "8 min read",
    accent: "#ea580c",
    icon: Landmark,
    content: [
      {
        paragraphs: [
          "A small business with a $500 monthly ad budget cannot compete on reach, but it can buy enough data to know whether a message works. The mistake is spreading the budget across five platforms and learning nothing.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "One platform, one offer, one audience at a time.",
          "Budget at least $300 per test.",
          "Measure cost per booked call, not views.",
          "Kill a losing ad in 14 days.",
        ],
      },
      {
        heading: "The script",
        paragraphs: [
          "\"If you have $500 a month, do not run ads on Google, Meta, and YouTube at the same time. You will not get enough data on any of them.\"",
          "\"Pick the platform where your customer already searches. For a local service, that is usually Google Search or YouTube. For a product, it is Meta.\"",
          "\"Spend $300 on one ad with one offer to one audience. Spend the other $200 on a second version with a different opening line. After 14 days, compare cost per booked call.\"",
          "\"If neither version books a call, the problem is the offer, not the platform. Change the offer before you change the channel.\"",
        ],
      },
      {
        heading: "The tracking requirement",
        paragraphs: [
          "Without call tracking, a small business cannot tell which ad produced which call. A tracking number costs about $10 a month and is the difference between guessing and knowing.",
        ],
      },
      {
        heading: "What to avoid",
        bullets: [
          "Splitting a small budget across platforms.",
          "Optimizing for views or clicks.",
          "Changing the creative before the test period ends.",
        ],
      },
    ],
  },
];
