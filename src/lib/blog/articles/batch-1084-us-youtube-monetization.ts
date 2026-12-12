import {
  Receipt,
  FileText,
  Landmark,
  BadgeDollarSign,
  Calculator,
  MapPin,
  Crown,
  Smartphone,
  ShoppingCart,
  ShieldCheck,
  PiggyBank,
  Scale,
  CreditCard,
  Building2,
  Wallet,
  Percent,
  CircleDollarSign,
  ClipboardCheck,
  Globe,
  TrendingUp,
} from "lucide-react";
import type { BlogPost } from "../types";

export const batch1084: BlogPost[] = [
  {
    slug: "w9-tax-form-youtube-creators",
    title: "The W-9 Form Every US YouTube Creator Has to Send",
    excerpt:
      "Google asks for a W-9 before it pays you. Here is what the form actually is, which boxes matter for a creator, and what happens if you skip it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "youtube-partner-program", "us-market"],
    readTime: "9 min read",
    accent: "#1d4ed8",
    icon: FileText,
    content: [
      {
        paragraphs: [
          "If you are a US creator in the YouTube Partner Program, Google will not release a dollar until you submit tax information. For most Americans that means a W-9, and the form trips up more creators than any other step in the setup process.",
          "The W-9 is not a tax return. It is a one-page request for your name, address, and taxpayer identification number so Google can report what it paid you on a 1099. You fill it out once in AdSense, and it stays on file until something changes.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "US creators submit a W-9, not a W-8BEN.",
          "Your legal name must match the IRS records exactly.",
          "A missing or mismatched TIN triggers backup withholding of 24%.",
          "Update the form within 30 days of a name or address change.",
        ],
      },
      {
        heading: "What each box means for a creator",
        paragraphs: [
          "Line 1 is your legal name. If you operate as an LLC taxed as a sole proprietor, this is your personal name, not the channel name. Line 2 is the business name, which is where the LLC or DBA goes. Putting your channel handle in either line is the most common mistake and the one that causes payment holds.",
          "The federal tax classification box is where creators hesitate. A single-member LLC that has not elected corporate status checks Individual or sole proprietor. A partnership checks Partnership. An S-corp checks S corporation. If you are not sure, you are almost certainly a sole proprietor.",
          "The TIN box takes your Social Security Number or your Employer Identification Number. If you have an EIN, use it. It keeps your SSN out of a third-party system and makes the form easier to update later.",
        ],
      },
      {
        heading: "When Google asks for it",
        bullets: [
          "Right after you are accepted into the YouTube Partner Program.",
          "Before your first payout clears the $100 threshold.",
          "Any time you change your legal name, address, or entity type.",
          "If AdSense flags a mismatch between your form and IRS records.",
        ],
      },
      {
        heading: "What happens if you get it wrong",
        paragraphs: [
          "A mismatch between the name and TIN on your W-9 and the IRS database triggers a CP2100 notice to Google, and Google responds by applying 24% backup withholding to your payments. You still get paid, but a quarter of your ad revenue disappears until the form is corrected.",
          "The fix is usually simple: resubmit the W-9 with the exact legal name on your Social Security card or your EIN letter. The withholding stops on the next payment cycle after the correction is verified.",
        ],
      },
      {
        heading: "The practical checklist",
        bullets: [
          "Pull your Social Security card or EIN confirmation letter.",
          "Use the legal name exactly as printed, including middle initial rules.",
          "Enter your home or business address, not a PO box.",
          "Sign electronically in AdSense and save the confirmation email.",
          "Revisit the form every January before tax season.",
        ],
      },
    ],
  },
  {
    slug: "irs-1099-youtube-income",
    title: "How the IRS 1099 Works for YouTube Income",
    excerpt:
      "Google sends a 1099-NEC or 1099-MISC for your ad revenue. Here is which one you get, when it arrives, and how to read it without guessing.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "1099", "us-market"],
    readTime: "9 min read",
    accent: "#0f766e",
    icon: Receipt,
    content: [
      {
        paragraphs: [
          "Every January, US creators open a PDF from Google and try to match it to their bank account. The 1099 is the IRS's copy of what Google says it paid you, and understanding it is the difference between a clean tax return and an audit letter.",
          "Google issues 1099-NEC for most creator payments and 1099-MISC in some cases. Both report non-employee compensation, and both go to the IRS whether or not you file them.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "You get a 1099 when you are paid $10 or more in a calendar year.",
          "The form reports gross payments before any withholding.",
          "1099-NEC goes in Schedule C, not as hobby income.",
          "Keep the PDF for at least seven years.",
        ],
      },
      {
        heading: "Which form you receive",
        paragraphs: [
          "1099-NEC is the standard form for self-employment income since 2020. If you are a US creator paid through AdSense, this is almost certainly what you will get. Box 1 shows nonemployee compensation, and that number is your gross ad revenue for the year.",
          "1099-MISC shows up in narrower situations, such as certain royalty or licensing arrangements. If you receive one, the amount goes in the royalties or other income section and may need a different treatment than your ad revenue.",
          "Some creators receive both because they earn ad revenue and also license content or sell through a Google program that reports separately.",
        ],
      },
      {
        heading: "Reading the numbers",
        bullets: [
          "Box 1 or Box 3: gross amount paid to you.",
          "Box 4: federal income tax withheld, usually zero unless backup withholding applied.",
          "Box 5 and 6: state and state tax withheld, if your state requires it.",
          "Box 7: the amount that is actually nonemployee compensation.",
        ],
      },
      {
        heading: "What to do with it",
        paragraphs: [
          "Enter the 1099 amount on Schedule C as gross receipts. Then subtract your expenses: camera gear, editing software, music licenses, a portion of your internet bill, and home office costs if you qualify. The difference is your net self-employment income, and that is what the self-employment tax is calculated on.",
          "Do not treat the 1099 as your only income. Sponsorships, affiliate commissions, and merchandise sales from other platforms do not appear on Google's form, but they are still taxable and still belong on Schedule C.",
        ],
      },
      {
        heading: "Common mistakes",
        bullets: [
          "Filing the 1099 amount as hobby income on Schedule 1.",
          "Forgetting that the 1099 is gross, not net.",
          "Ignoring a 1099 because the amount was small.",
          "Missing the January 31 delivery date and assuming no form exists.",
        ],
      },
    ],
  },
  {
    slug: "schedule-c-youtube-creator",
    title: "Filling Out Schedule C as a YouTube Creator",
    excerpt:
      "Schedule C is where your channel becomes a business on paper. Here is a line-by-line walkthrough for a US creator with ad revenue and expenses.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "schedule-c", "us-market"],
    readTime: "10 min read",
    accent: "#7c3aed",
    icon: ClipboardCheck,
    content: [
      {
        paragraphs: [
          "A YouTube channel that earns money is a business in the eyes of the IRS, even if you never formed an LLC. That means Schedule C, the profit and loss form for sole proprietors, and it means you need to know where each dollar goes.",
          "The good news is that Schedule C is short. The hard part is having the records to fill it in without reconstructing a year of spending from memory.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Part I is income, Part II is expenses, Part V is the rest.",
          "Your business code is usually 711510, independent artists and writers.",
          "Net profit flows to Schedule SE for self-employment tax.",
          "A loss is allowed, but repeated losses invite scrutiny.",
        ],
      },
      {
        heading: "Part I: income",
        paragraphs: [
          "Line 1 is gross receipts. That is every dollar your channel earned: AdSense, sponsorships, affiliate payouts, Super Chat, memberships, and merchandise. If you received a 1099 from Google, the amount goes here, but it is not the whole number unless ads are your only income.",
          "Line 2 is returns and allowances, which is rare for creators. Line 4 is cost of goods sold, which only applies if you sell physical products like merch. Most creators leave it blank and carry gross receipts straight to line 7.",
        ],
      },
      {
        heading: "Part II: the expenses that matter",
        bullets: [
          "Advertising: paid promotion for your channel.",
          "Car and truck: mileage to shoots, tracked with a log.",
          "Commissions and fees: PayPal, Stripe, and platform cuts.",
          "Contract labor: editors, thumbnail designers, and VAs you paid $600 or more.",
          "Insurance: equipment and liability coverage.",
          "Office expense: software subscriptions and supplies.",
          "Rent or lease: studio space, if you rent one.",
          "Supplies: props, SD cards, and consumables.",
          "Utilities: the business share of internet and power.",
          "Other expenses: itemize music licenses, stock footage, and hosting.",
        ],
      },
      {
        heading: "The home office question",
        paragraphs: [
          "If you edit in a dedicated room, you can deduct the business percentage of rent, utilities, and internet. The simplified method gives you $5 per square foot up to 300 square feet, which is $1,500. The regular method requires more records but often produces a larger deduction in expensive cities.",
          "The room must be used regularly and exclusively for the business. A corner of the living room where the family also watches TV does not qualify.",
        ],
      },
      {
        heading: "Where it goes next",
        paragraphs: [
          "Net profit on line 31 moves to Schedule 1 and to Schedule SE. Self-employment tax is 15.3% on the first $176,100 of net earnings for 2026, then 2.9% above that. Half of the self-employment tax is deductible on Schedule 1.",
          "If you also have a W-2 job, the self-employment tax still applies to your channel income, but the Social Security portion is capped by your combined wages.",
        ],
      },
    ],
  },
  {
    slug: "self-employment-tax-youtube-adsense",
    title: "Self-Employment Tax on AdSense Income, Explained",
    excerpt:
      "The 15.3% self-employment tax surprises new creators. Here is how it is calculated, what offsets it, and how to plan for it monthly.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "self-employment", "us-market"],
    readTime: "9 min read",
    accent: "#b91c1c",
    icon: Calculator,
    content: [
      {
        paragraphs: [
          "A creator who earns $40,000 from AdSense does not owe income tax on $40,000. They owe income tax on roughly $37,000 after the standard deduction, plus self-employment tax on about $36,900. That second number is the one that catches people.",
          "Self-employment tax exists because nobody withholds Social Security and Medicare from your ad revenue. You pay both halves yourself, which is why the rate looks high.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "The rate is 15.3% up to the Social Security wage base.",
          "Only 92.35% of net profit is subject to the tax.",
          "Half of the tax is deductible against income tax.",
          "You pay it quarterly, not once a year.",
        ],
      },
      {
        heading: "The calculation",
        paragraphs: [
          "Start with net profit from Schedule C. Multiply by 0.9235. That gives your net earnings from self-employment. Multiply that by 15.3% for the Social Security and Medicare portions combined, subject to the wage base cap.",
          "For 2026, the Social Security wage base is $184,500. Above that, only the 2.9% Medicare portion applies. If you have a W-2 job, your wages count toward the cap, so your channel income may only owe the 2.9%.",
        ],
      },
      {
        heading: "A worked example",
        paragraphs: [
          "Say your channel nets $50,000 after expenses. Multiply by 0.9235 to get $46,175. Multiply by 15.3% to get about $7,065 in self-employment tax. Half of that, roughly $3,532, is deductible on Schedule 1, which lowers your income tax.",
          "On top of that you owe federal income tax on the $50,000 minus the standard deduction and the half-SE-tax deduction. At the 12% bracket, that is a few thousand more.",
        ],
      },
      {
        heading: "Planning for it",
        bullets: [
          "Set aside 25 to 30% of every payout in a separate account.",
          "Pay quarterly estimated taxes to avoid the underpayment penalty.",
          "Use the annualized income method if your income is lumpy.",
          "Recheck the wage base each January; it changes.",
        ],
      },
      {
        heading: "What does not count",
        paragraphs: [
          "Money you spend on equipment, software, and contractors is not subject to self-employment tax because it reduces net profit first. That is why keeping receipts matters: every legitimate expense lowers both income tax and self-employment tax.",
          "Gifts from viewers with no expectation of anything in return are generally not self-employment income, but platform payments like Super Chat are, because the platform reports them as earnings.",
        ],
      },
    ],
  },
  {
    slug: "sales-tax-youtube-merch-nexus",
    title: "Sales Tax on YouTube Merch: Where Nexus Actually Applies",
    excerpt:
      "Selling merch to viewers in 50 states sounds like a tax nightmare. Here is how nexus works, when print-on-demand saves you, and what to track.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "merch", "us-market"],
    readTime: "9 min read",
    accent: "#c2410c",
    icon: MapPin,
    content: [
      {
        paragraphs: [
          "Merch is the most common way US creators accidentally create a tax obligation in a state they have never visited. The rule that decides this is nexus, and it is more forgiving than most creators fear.",
          "Nexus means you have enough connection to a state that it can require you to collect and remit sales tax. Physical presence is one kind. Economic activity is the other, and it is measured in dollars and transactions.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Economic nexus thresholds are typically $100,000 in sales or 200 transactions.",
          "Print-on-demand platforms usually handle collection for you.",
          "Your home state always has nexus.",
          "Keep a per-state sales report even if you collect nothing.",
        ],
      },
      {
        heading: "When you have nexus",
        paragraphs: [
          "You always have nexus in the state where you live or where your business is registered. If you store inventory in a warehouse in another state, that state has nexus too.",
          "Economic nexus kicks in when your sales into a state cross its threshold. Most states use $100,000, and about a dozen also count 200 or more separate transactions. A creator selling 300 t-shirts at $30 each has $9,000 in sales but 300 transactions, which can trigger nexus in a transaction-count state.",
        ],
      },
      {
        heading: "How print-on-demand changes it",
        paragraphs: [
          "When you use a print-on-demand service, the platform manufactures and ships on your behalf. Many of them collect and remit sales tax in states where they have nexus, which covers most of the country. You still need to confirm this in their documentation, because the arrangement varies.",
          "If the platform collects, you generally do not collect again. If it does not, you are responsible for registering and filing in each state where you have nexus.",
        ],
      },
      {
        heading: "What to track",
        bullets: [
          "Gross sales by state, monthly.",
          "Transaction count by state.",
          "Which platform collected tax and which did not.",
          "Registration dates and filing frequencies per state.",
        ],
      },
      {
        heading: "The practical approach",
        paragraphs: [
          "Start with your home state and the platform's collection coverage. Add states only when a threshold is crossed, and register before the next filing period rather than after. Most creators with modest merch volume never need to register anywhere beyond home.",
          "If you sell through YouTube's own shopping features or a marketplace, the marketplace may be the seller of record. Read the terms before assuming you are responsible.",
        ],
      },
    ],
  },
  {
    slug: "us-youtube-premium-revenue",
    title: "YouTube Premium Revenue for US Creators",
    excerpt:
      "Premium viewers pay for the platform, and part of that money reaches you. Here is how the pool works and why US audiences are worth more.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "premium", "us-market", "revenue"],
    readTime: "8 min read",
    accent: "#0369a1",
    icon: Crown,
    content: [
      {
        paragraphs: [
          "YouTube Premium subscribers do not see ads, but they still generate revenue for creators. The money comes from a share of subscription fees, distributed based on watch time, and it shows up in your revenue report as a separate line.",
          "US Premium subscribers pay more per month than subscribers in most other countries, which makes a US-heavy audience more valuable per watch hour than a global one.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Premium revenue is pooled and split by watch time.",
          "It appears separately from ad revenue in analytics.",
          "US subscribers contribute more per hour than most markets.",
          "Longer watch sessions increase your share of the pool.",
        ],
      },
      {
        heading: "How the pool works",
        paragraphs: [
          "YouTube collects subscription fees, takes its share, and puts the rest into a pool. That pool is divided among creators based on how much Premium watch time each channel generated. It is not a per-view payment, so a channel with long sessions earns more per subscriber than one with short ones.",
          "The pool is global, but the fees that feed it are not uniform. A US subscriber at $13.99 a month contributes more than a subscriber in a market where Premium costs a few dollars.",
        ],
      },
      {
        heading: "Why US audiences matter here",
        paragraphs: [
          "If a large share of your watch time comes from the US, your Premium revenue per thousand views will be higher than a channel with the same views from lower-priced markets. This is one of the reasons US-focused content earns more overall, not just on ads.",
          "The effect compounds with ad revenue. US viewers carry higher CPMs and higher Premium contributions at the same time.",
        ],
      },
      {
        heading: "Where to find it",
        bullets: [
          "YouTube Studio, Analytics, Revenue, then the Premium revenue line.",
          "The monthly breakdown in AdSense, under YouTube revenue.",
          "Compare Premium RPM against ad RPM to see the mix.",
        ],
      },
      {
        heading: "What you can influence",
        paragraphs: [
          "You cannot change the pool size, but you can change your share of it. Longer average view duration means more Premium watch time credited to your channel. Content that keeps people watching past the midpoint does better in the pool than content that loses them early.",
          "You can also target US search intent more directly. Content that answers questions US viewers are actively searching gets more US watch time, which lifts both ad and Premium revenue.",
        ],
      },
    ],
  },
  {
    slug: "shorts-ad-revenue-us-rpm",
    title: "Shorts Ad Revenue and US RPM: What to Expect",
    excerpt:
      "Shorts pay far less per view than long-form, but US Shorts RPM is still the highest in the world. Here is the realistic range and how to raise it.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "shorts", "us-market", "rpm"],
    readTime: "9 min read",
    accent: "#be123c",
    icon: Smartphone,
    content: [
      {
        paragraphs: [
          "Shorts revenue is pooled across all Shorts, then divided by views. That structure means individual Shorts do not carry their own CPM, and a viral Short can earn far less than its view count suggests.",
          "US Shorts RPM typically lands between $0.05 and $0.15 per thousand views, compared with $2 to $10 for long-form in the same market. The gap is large, but Shorts still work as a discovery engine that feeds long-form.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Shorts revenue is pooled, not per-video.",
          "US Shorts RPM is the highest of any market.",
          "Music-heavy Shorts split revenue with rights holders.",
          "Shorts are best treated as a funnel, not a paycheck.",
        ],
      },
      {
        heading: "How the pool is divided",
        paragraphs: [
          "YouTube takes the ad revenue from the Shorts feed, sets aside the music licensing share, and puts the rest into a creator pool. Your share of that pool is based on your Shorts views as a fraction of total eligible Shorts views.",
          "This is why two creators with the same number of views can earn different amounts. The pool size changes month to month, and the music share changes with what is being used.",
        ],
      },
      {
        heading: "Why US views pay more",
        paragraphs: [
          "Advertisers pay more to reach US viewers, so the pool is weighted by where the views come from. A Short with 80% US views contributes more to your share than one with 20% US views at the same total count.",
          "Content with US-specific hooks, references, and search terms tends to pull a higher US share of views, which lifts the effective RPM.",
        ],
      },
      {
        heading: "Raising Shorts revenue",
        bullets: [
          "Use original audio instead of licensed music where possible.",
          "Target US trends and US search phrasing.",
          "Link every Short to a long-form video in the same topic.",
          "Track Shorts RPM monthly rather than per video.",
        ],
      },
      {
        heading: "The honest math",
        paragraphs: [
          "A creator with 10 million monthly Shorts views at a $0.10 RPM earns about $1,000. The same creator with 500,000 long-form views at a $4 RPM earns $2,000. Shorts scale reach; long-form scales revenue.",
          "The strongest strategy is using Shorts to find what resonates, then building long-form around the winners. That is where the US RPM advantage actually converts into income.",
        ],
      },
    ],
  },
  {
    slug: "youtube-shopping-us-creators",
    title: "YouTube Shopping for US Creators: Tags, Commissions, and Rules",
    excerpt:
      "Product tagging can add real income to a US channel. Here is how the program works, what you can tag, and the disclosure rules that apply.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "shopping", "affiliate", "us-market"],
    readTime: "9 min read",
    accent: "#15803d",
    icon: ShoppingCart,
    content: [
      {
        paragraphs: [
          "YouTube Shopping lets US creators tag products in videos, Shorts, and live streams. When a viewer buys through the tag, the creator earns a commission. It is one of the few revenue streams that does not depend on ad rates.",
          "The program has expanded steadily in the US, and the eligibility bar is lower than many creators assume. You need to be in the Partner Program and meet the Shopping-specific requirements, which are separate from the ad requirements.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "You must be in the YouTube Partner Program to tag products.",
          "Commission rates vary by merchant and category.",
          "FTC disclosure is required on every video with tags.",
          "Only tag products you have actually used.",
        ],
      },
      {
        heading: "How the money works",
        paragraphs: [
          "Commission is set by the merchant, not by YouTube. Rates range from a few percent on electronics to 20% or more on some apparel and beauty products. YouTube takes a share of the commission, and the rest is paid to you through AdSense.",
          "Because rates vary so widely, a $50 product at 20% pays more than a $500 product at 2%. Choosing what to tag matters more than how many tags you add.",
        ],
      },
      {
        heading: "What you can tag",
        bullets: [
          "Products from merchants in the YouTube Shopping affiliate program.",
          "Your own merchandise store, if connected.",
          "Products in eligible categories, which exclude some restricted goods.",
          "Items shown in the video, not unrelated products.",
        ],
      },
      {
        heading: "The disclosure rule",
        paragraphs: [
          "The FTC requires clear disclosure when you have a material connection to a product, and a commission counts. Put the disclosure in the video itself, spoken or on screen, and in the description. A line buried at the bottom of the description is not enough.",
          "YouTube also provides a paid promotion checkbox. Check it. It adds a label to the video and satisfies the platform side of the requirement.",
        ],
      },
      {
        heading: "Making tags convert",
        paragraphs: [
          "Tags convert best when the product is central to the video. A review, a tutorial, or a comparison gives the viewer a reason to click. A tag on a video where the product appears for two seconds rarely earns anything.",
          "Put the most relevant product first, keep the tag shelf to three or four items, and mention the product by name in the video so the viewer connects the tag to what they are watching.",
        ],
      },
    ],
  },
  {
    slug: "ftc-ai-disclosure-youtube-us",
    title: "FTC Disclosure for AI Content on US YouTube Channels",
    excerpt:
      "AI-generated voices, avatars, and scripts now carry disclosure obligations. Here is what the FTC and YouTube each require from US creators.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "ftc", "ai", "us-market"],
    readTime: "9 min read",
    accent: "#4338ca",
    icon: ShieldCheck,
    content: [
      {
        paragraphs: [
          "Two separate rules apply to AI content on a US channel. YouTube requires disclosure of realistic synthetic media. The FTC requires disclosure when AI changes what a viewer would reasonably believe about a product or a person.",
          "Most creators only know about the YouTube rule. The FTC rule is the one with legal teeth, and it applies to sponsored content, reviews, and testimonials.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "YouTube requires a label for realistic altered or synthetic content.",
          "The FTC requires disclosure when AI affects a product claim.",
          "AI-generated testimonials are treated as deceptive if not disclosed.",
          "Disclosure must be clear, not buried in a description.",
        ],
      },
      {
        heading: "The YouTube rule",
        paragraphs: [
          "YouTube asks creators to disclose when content is realistic and has been meaningfully altered or synthetically generated. The disclosure appears in the video description and as a label on the player. It is required for things like AI voices that sound like a real person, synthetic scenes that look real, and events that did not happen.",
          "It is not required for clearly animated content, obvious fantasy, or AI used for productivity like scripts, titles, or thumbnails.",
        ],
      },
      {
        heading: "The FTC rule",
        paragraphs: [
          "The FTC's endorsement guides apply to AI the same way they apply to a human spokesperson. If an AI avatar delivers a testimonial about a product, the viewer needs to know it is AI. If an AI voice claims a result, the claim must be substantiated.",
          "The FTC has been explicit that using AI to fake a testimonial or a review is deceptive, regardless of whether the product works. The disclosure has to be prominent and understandable.",
        ],
      },
      {
        heading: "Where to put the disclosure",
        bullets: [
          "On screen at the start of the segment, not just at the end.",
          "Spoken in the voiceover if the AI voice is central.",
          "In the description, in plain language.",
          "In the YouTube disclosure checkbox when the content is realistic.",
        ],
      },
      {
        heading: "The safe pattern",
        paragraphs: [
          "If you use AI for scripting, editing, or thumbnails, no disclosure is needed. If you use AI to generate a person, a voice, or a scene that could be mistaken for real, disclose it in the video and check the YouTube box. If the AI content makes a product claim, treat it like a paid endorsement and disclose the relationship.",
          "When in doubt, disclose. The cost of a clear label is small. The cost of an FTC action is not.",
        ],
      },
    ],
  },
  {
    slug: "youtube-tax-deductions-us-creator",
    title: "Tax Deductions US YouTube Creators Actually Qualify For",
    excerpt:
      "Most creators leave money on the table because they do not know what counts. Here are the deductions that hold up, and the ones that do not.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "deductions", "us-market"],
    readTime: "10 min read",
    accent: "#a16207",
    icon: PiggyBank,
    content: [
      {
        paragraphs: [
          "A creator who earns $60,000 and deducts nothing pays tax on $60,000. The same creator with $18,000 in legitimate deductions pays tax on $42,000, which is a difference of several thousand dollars in tax and self-employment tax combined.",
          "The deductions are ordinary and necessary business expenses. The problem is that most creators do not track them, and by April the receipts are gone.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Equipment, software, and contractor payments are fully deductible.",
          "Home office requires exclusive use.",
          "Mileage needs a contemporaneous log.",
          "Meals are 50% deductible and only when business-related.",
        ],
      },
      {
        heading: "The solid deductions",
        bullets: [
          "Cameras, lenses, microphones, lights, and tripods.",
          "Editing software, stock footage, and music licenses.",
          "Computer and storage drives used for production.",
          "Internet and phone, at the business-use percentage.",
          "Contract editors, thumbnail designers, and VAs.",
          "Studio rent, if you rent space.",
          "Props and set materials used in videos.",
          "Professional development: courses and conferences.",
          "Business insurance for equipment.",
        ],
      },
      {
        heading: "The home office",
        paragraphs: [
          "The simplified method is $5 per square foot up to 300 square feet. The regular method uses actual expenses multiplied by the business percentage of your home. The regular method usually wins if you rent in an expensive city, but it requires keeping utility and rent records.",
          "The room has to be used regularly and exclusively for the channel. A shared room does not qualify, and claiming one that does not qualify is a common audit trigger.",
        ],
      },
      {
        heading: "Mileage and travel",
        paragraphs: [
          "Driving to a shoot, a supplier, or a client meeting is deductible at the standard mileage rate. Commuting from home to your usual workspace is not. Keep a log with date, destination, purpose, and miles.",
          "Travel to a conference or a filming location is deductible if the primary purpose is business. Mixing a vacation into a business trip requires allocating the personal days out.",
        ],
      },
      {
        heading: "What does not hold up",
        bullets: [
          "Everyday clothing that could be worn outside the video.",
          "Meals with no business purpose.",
          "A car used mostly for personal driving.",
          "A home office that is also a guest room.",
          "Equipment bought for personal use and used once on camera.",
        ],
      },
    ],
  },
  {
    slug: "us-state-income-tax-youtube-creator",
    title: "State Income Tax for US YouTube Creators",
    excerpt:
      "Nine states have no income tax, and the rest want a piece of your channel. Here is where you owe and how to handle moving between states.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "state-tax", "us-market"],
    readTime: "9 min read",
    accent: "#0e7490",
    icon: Landmark,
    content: [
      {
        paragraphs: [
          "Federal tax is only half the picture for a US creator. Your state wants income tax too, and the rate ranges from zero to more than 13%. Where you live while you earn is what decides it.",
          "Creators who move during the year, travel full-time, or work from a second home have the most complicated situations, and the rules are not intuitive.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Nine states have no income tax on wages.",
          "Most states tax your channel income where you are domiciled.",
          "Moving mid-year usually means filing two part-year returns.",
          "Some states tax nonresidents on income sourced there.",
        ],
      },
      {
        heading: "The no-tax states",
        paragraphs: [
          "Alaska, Florida, Nevada, New Hampshire, South Dakota, Tennessee, Texas, Washington, and Wyoming have no state income tax on wages. New Hampshire taxes interest and dividends only, and that tax is being phased out.",
          "For a creator earning $80,000, moving from California to Texas can save several thousand dollars a year in state tax. The savings are real, but the move has to be genuine, with a new domicile, driver's license, and voter registration.",
        ],
      },
      {
        heading: "Domicile versus residence",
        paragraphs: [
          "Domicile is the state you intend to return to. Residence is where you physically are. High-tax states audit creators who claim to move but keep their home, car registration, and family in the old state.",
          "If you spend more than 183 days in a state, most states treat you as a resident regardless of where your mail goes.",
        ],
      },
      {
        heading: "Moving mid-year",
        bullets: [
          "File a part-year return in each state.",
          "Allocate income to the days you were in each state.",
          "Keep the closing and lease documents for the move.",
          "Update your address with AdSense and your bank.",
        ],
      },
      {
        heading: "Local taxes",
        paragraphs: [
          "Some cities add their own income tax, including New York City, Philadelphia, and Detroit. If you live or work in one of them, the local return is separate from the state return.",
          "Business taxes can also apply if you operate as an LLC or corporation. A single-member LLC taxed as a sole proprietor usually files only personal returns, but some states charge a minimum franchise tax regardless of income.",
        ],
      },
    ],
  },
  {
    slug: "youtube-creator-llc-us",
    title: "Should a US YouTube Creator Form an LLC?",
    excerpt:
      "An LLC is not a tax strategy by itself. Here is what it actually changes for a creator, when it helps, and when it just adds paperwork.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "llc", "us-market"],
    readTime: "9 min read",
    accent: "#4d7c0f",
    icon: Building2,
    content: [
      {
        paragraphs: [
          "Every creator forum says to form an LLC. Few explain what it does. An LLC separates your business from your personal assets, and that is the main benefit. It does not lower your income tax unless you elect S-corp status, and that election has its own costs.",
          "For a creator earning under $50,000 a year with no employees and no significant liability exposure, an LLC is often optional. Above that, the calculus changes.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "An LLC limits personal liability, not income tax.",
          "S-corp election can cut self-employment tax above roughly $60,000 net.",
          "S-corp requires payroll and a reasonable salary.",
          "State filing fees and annual reports apply.",
        ],
      },
      {
        heading: "What the LLC protects",
        paragraphs: [
          "If someone sues the channel over a video, a contract, or a product, an LLC keeps the claim against the business rather than your personal savings. That matters most if you review products, make claims about health or finance, or sell merchandise.",
          "The protection is not absolute. Commingling business and personal money, or failing to follow formalities, lets a court disregard the LLC. A separate bank account and clean records are part of the deal.",
        ],
      },
      {
        heading: "When the S-corp election pays",
        paragraphs: [
          "A sole proprietor pays 15.3% self-employment tax on net profit. An S-corp owner pays payroll tax only on a reasonable salary, and takes the rest as distributions. At $100,000 net profit, paying yourself a $60,000 salary can save several thousand dollars.",
          "The trade-off is payroll administration, a separate tax return, and state-level fees that can run $800 or more a year in California. Below roughly $60,000 net, the savings often do not cover the cost.",
        ],
      },
      {
        heading: "The paperwork",
        bullets: [
          "Articles of organization with the state.",
          "An EIN from the IRS.",
          "A business bank account.",
          "An operating agreement, even for a single member.",
          "Annual report and franchise tax where applicable.",
        ],
      },
      {
        heading: "The practical answer",
        paragraphs: [
          "If you are earning steadily and have assets to protect, form the LLC. If you are still building and earning under $30,000, a sole proprietorship with good records is simpler and costs nothing.",
          "Either way, get an EIN. It lets you fill out a W-9 without exposing your Social Security Number, and it is free from the IRS.",
        ],
      },
    ],
  },
  {
    slug: "youtube-sponsorship-rates-us-creators",
    title: "What US YouTube Sponsorships Actually Pay in 2026",
    excerpt:
      "Sponsorship rates vary by niche, audience, and format. Here are the ranges US creators report and the factors that move the number.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "sponsorship", "us-market", "rates"],
    readTime: "9 min read",
    accent: "#9d174d",
    icon: BadgeDollarSign,
    content: [
      {
        paragraphs: [
          "Sponsorship is the highest-margin revenue on most US channels. A single integrated segment can pay more than a month of ad revenue, and the rate depends on far more than subscriber count.",
          "The commonly cited range is $20 to $50 per thousand views for a dedicated video, and $10 to $25 per thousand for an integration. Those numbers are a starting point, not a rule.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Rates track views, not subscribers.",
          "Finance, B2B, and tech pay the most per view.",
          "US audiences command a premium over global ones.",
          "Long-term deals pay less per video but more in total.",
        ],
      },
      {
        heading: "The ranges by format",
        bullets: [
          "Dedicated video: $20 to $50 per thousand views.",
          "60 to 90 second integration: $10 to $25 per thousand views.",
          "Shorts integration: $2 to $8 per thousand views.",
          "Live stream mention: $500 to $5,000 flat, depending on audience.",
          "Newsletter or community post: $100 to $1,000 flat.",
        ],
      },
      {
        heading: "What moves the number",
        paragraphs: [
          "Niche is the biggest factor. A personal finance channel with 50,000 views per video can charge more than an entertainment channel with 500,000, because the audience is worth more to the advertiser. B2B software, insurance, and investing pay the highest premiums.",
          "Audience geography is second. A US-heavy audience is worth more than a global one at the same view count, which is why US-focused content commands higher rates.",
          "Format and exclusivity come next. A dedicated video with a 60-day exclusivity clause is worth more than a 30-second mention with no exclusivity.",
        ],
      },
      {
        heading: "How to price your first deal",
        paragraphs: [
          "Take your average views per video over the last 90 days, not your best video. Multiply by the low end of the range for your niche. That is your floor. Add 30% if the brand wants exclusivity, usage rights, or a dedicated video.",
          "Quote a range, not a single number. It signals that the price depends on deliverables and leaves room to negotiate without discounting.",
        ],
      },
      {
        heading: "The mistake to avoid",
        paragraphs: [
          "Do not price on subscriber count. Brands have learned that subscribers do not equal views, and a channel with 500,000 subscribers and 20,000 views per video will be paid on the 20,000. Build your media kit around views, watch time, and audience demographics instead.",
        ],
      },
    ],
  },
  {
    slug: "youtube-brand-deal-contract-us",
    title: "Reading a YouTube Brand Deal Contract as a US Creator",
    excerpt:
      "The clauses that matter are rarely the ones you notice. Here are the terms US creators should negotiate before signing a sponsorship.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "sponsorship", "contracts", "us-market"],
    readTime: "9 min read",
    accent: "#1e3a8a",
    icon: Scale,
    content: [
      {
        paragraphs: [
          "A brand deal contract is a business document, and the terms that cost creators the most money are usually in the middle, not the top. Payment terms, usage rights, and exclusivity are where deals go wrong.",
          "You do not need a lawyer for every deal, but you do need to read every clause and know which ones to push back on.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Net 30 or Net 45 is standard; Net 90 is not.",
          "Usage rights should be time-limited and priced.",
          "Exclusivity should name the competitors and the window.",
          "Kill fees protect you if the brand cancels.",
        ],
      },
      {
        heading: "Payment terms",
        paragraphs: [
          "Net 30 means the brand pays 30 days after the invoice. Net 60 and Net 90 are common in larger companies and are a cash-flow problem for creators. Ask for 50% upfront and the balance on delivery, or at minimum Net 30.",
          "Also check what triggers the invoice. Some contracts tie payment to the brand's approval of the video, which can delay it indefinitely. Tie it to publication instead.",
        ],
      },
      {
        heading: "Usage rights",
        paragraphs: [
          "Usage rights let the brand run your video as an ad on their own channels. That is valuable, and it should be paid for separately. A common structure is 30% of the deal fee for 30 days of paid usage, with a renewal option.",
          "Watch for perpetual, worldwide, all-media rights. That is the brand buying your content forever for the same price. Cap the term and the channels.",
        ],
      },
      {
        heading: "Exclusivity",
        paragraphs: [
          "An exclusivity clause stops you from working with competitors for a period. It should name the specific competitors, not an entire category, and it should be limited to 30 or 60 days.",
          "A clause that says you cannot work with any company in the brand's industry for a year is a category lock, and it should be priced like one.",
        ],
      },
      {
        heading: "The clauses to add",
        bullets: [
          "A kill fee of 50% if the brand cancels after signing.",
          "Creative control: the brand approves the brief, not the final edit.",
          "A correction window for factual errors, not unlimited revisions.",
          "FTC disclosure language that satisfies both parties.",
        ],
      },
    ],
  },
  {
    slug: "youtube-payout-threshold-us",
    title: "The $100 Payout Threshold and How US Creators Get Paid",
    excerpt:
      "AdSense holds your money until you clear $100. Here is how the payment cycle works, why payments get held, and how to avoid delays.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "payouts", "adsense", "us-market"],
    readTime: "8 min read",
    accent: "#047857",
    icon: CreditCard,
    content: [
      {
        paragraphs: [
          "US creators get paid through AdSense, and AdSense does not send anything until your balance reaches $100. That threshold is the reason new creators see revenue in Studio but nothing in their bank account.",
          "The payment cycle runs monthly. Earnings from a month are finalized around the 3rd of the following month, and payment goes out between the 21st and the 26th if you have cleared the threshold.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "$100 is the US payment threshold.",
          "Payments go out once a month, not on demand.",
          "Tax information must be verified before the first payment.",
          "A held payment is usually a verification issue.",
        ],
      },
      {
        heading: "The monthly cycle",
        paragraphs: [
          "Earnings are estimated during the month and finalized after it ends. Around the 3rd, the finalized amount is added to your balance. If the balance is over $100, a payment is issued between the 21st and the 26th.",
          "If you are under $100, the balance carries forward. There is no penalty for a small balance, but there is also no way to withdraw early.",
        ],
      },
      {
        heading: "Why payments get held",
        bullets: [
          "Tax information not submitted or not verified.",
          "Name mismatch between your bank account and AdSense.",
          "Address verification PIN not entered.",
          "Suspicious activity review on the account.",
        ],
      },
      {
        heading: "Getting paid faster",
        paragraphs: [
          "Complete the tax form and address verification as soon as you are accepted into the Partner Program. Both are prerequisites, and both can take weeks to clear.",
          "Make sure the payee name on AdSense matches the name on your bank account exactly. A middle initial or a business name difference is enough to trigger a hold.",
          "Keep your payment method current. An expired card or a closed bank account will hold the payment until it is updated.",
        ],
      },
      {
        heading: "Multiple revenue sources",
        paragraphs: [
          "Ad revenue, Premium revenue, memberships, Super Chat, and Shopping commissions all flow into the same AdSense balance. That means a channel earning $40 a month from ads and $70 from memberships clears the threshold together.",
          "Sponsorships and affiliate programs outside YouTube do not go through AdSense. Those are invoiced separately and paid on their own terms.",
        ],
      },
    ],
  },
  {
    slug: "youtube-memberships-us-tax",
    title: "How YouTube Memberships and Super Chat Are Taxed in the US",
    excerpt:
      "Viewer support feels like a gift, but the IRS treats it as income. Here is how memberships and Super Chat are reported and taxed.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "memberships", "us-market"],
    readTime: "8 min read",
    accent: "#7e22ce",
    icon: Wallet,
    content: [
      {
        paragraphs: [
          "Membership fees and Super Chat payments arrive through AdSense, and Google reports them as income. They are not gifts, even though they feel like it, and they are subject to both income tax and self-employment tax.",
          "The good news is that the reporting is simple: they are included in the same 1099 as your ad revenue, and they go on the same Schedule C.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "Memberships and Super Chat are self-employment income.",
          "They appear on the same 1099 as ad revenue.",
          "Platform fees reduce your gross, not your taxable amount.",
          "Direct gifts outside the platform are treated differently.",
        ],
      },
      {
        heading: "What counts as income",
        paragraphs: [
          "A membership fee is payment for access to perks, which makes it business income. A Super Chat is payment for visibility during a stream, which is also business income. Both are reported to the IRS on a 1099-NEC.",
          "The platform's cut is a business expense, not a reduction in the reported amount. If a viewer pays $5 and YouTube keeps $1.50, you report $5 in gross receipts and deduct the $1.50 as a platform fee.",
        ],
      },
      {
        heading: "Direct gifts",
        paragraphs: [
          "Money sent directly through a payment app with no expectation of anything in return is generally a gift, and gifts are not taxable income to the recipient. The line is expectation. If the viewer is paying for perks, access, or a shoutout, it is income.",
          "The IRS has been clear that creators who receive money in exchange for content or access are running a business. Calling it a gift does not change the treatment.",
        ],
      },
      {
        heading: "Keeping records",
        bullets: [
          "Download the monthly AdSense revenue report.",
          "Separate memberships from Super Chat in your bookkeeping.",
          "Track platform fees as an expense category.",
          "Match the annual total to the 1099 before filing.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "A creator with $20,000 in memberships and $10,000 in Super Chat has $30,000 of self-employment income that some creators fail to report because it does not look like a paycheck. The 1099 includes it, so the IRS already knows.",
          "Reporting it correctly also lets you deduct the costs of delivering the perks, from exclusive video production to the software you use to manage members.",
        ],
      },
    ],
  },
  {
    slug: "youtube-adsense-payment-us-bank",
    title: "Setting Up AdSense Payments to a US Bank Account",
    excerpt:
      "The payment setup is where many US creators get stuck. Here is the verification process, the name-matching rule, and the fixes for common holds.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "payouts", "adsense", "us-market"],
    readTime: "8 min read",
    accent: "#0369a1",
    icon: Landmark,
    content: [
      {
        paragraphs: [
          "AdSense verifies your identity and address before it sends money, and the verification steps are the most common reason a first payment is delayed. The process takes a few weeks even when everything is correct.",
          "US creators can receive payment by direct deposit or check. Direct deposit is faster and free, and it is the default recommendation.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "The payee name must match the bank account name.",
          "Address verification uses a PIN mailed to your address.",
          "Direct deposit takes 1 to 3 business days after issue.",
          "Changing banks requires re-verification.",
        ],
      },
      {
        heading: "The verification steps",
        paragraphs: [
          "First, confirm your identity with a government ID. Second, confirm your address. AdSense mails a PIN to the address on file, and you enter it in the account. The PIN can take two to four weeks to arrive.",
          "Third, submit tax information. For US creators that is the W-9, and it must be verified before the first payment.",
        ],
      },
      {
        heading: "The name-matching rule",
        paragraphs: [
          "The payee name in AdSense must match the name on the bank account. If your AdSense account is under your personal name and your bank account is under an LLC, the payment will be held.",
          "The fix is to make them match. Either change the AdSense payee to the LLC name, or use a personal account. Do this before the first payment, not after.",
        ],
      },
      {
        heading: "Common holds and fixes",
        bullets: [
          "PIN not entered: request a new PIN after 4 weeks.",
          "Name mismatch: update the payee or the bank account.",
          "Tax form rejected: resubmit with the exact legal name.",
          "Bank rejects the deposit: confirm the routing and account numbers.",
        ],
      },
      {
        heading: "Changing payment methods",
        paragraphs: [
          "You can change the bank account at any time, but the new account goes through a short verification period before payments resume. Plan the change for a month when you are under the threshold to avoid a delay.",
          "If you close a bank account, update AdSense before the next payment cycle. A payment sent to a closed account is returned and can take a month to reissue.",
        ],
      },
    ],
  },
  {
    slug: "youtube-monetization-us-vs-global-rpm",
    title: "Why US Views Pay More: RPM by Country Explained",
    excerpt:
      "The same video earns different amounts depending on where viewers are. Here is the gap between US and global RPM and how to shift the mix.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "rpm", "us-market", "analytics"],
    readTime: "9 min read",
    accent: "#b45309",
    icon: Globe,
    content: [
      {
        paragraphs: [
          "A US viewer is worth several times a viewer from a lower-CPM market on the same video. That is not a YouTube policy; it is advertiser demand. US advertisers pay more to reach US consumers, and that premium flows to creators.",
          "The gap is large enough that shifting your audience mix toward the US can double your revenue without adding a single view.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "US RPM is typically 3 to 10 times higher than global averages.",
          "Geography affects both ad and Premium revenue.",
          "Language and search phrasing shift the audience mix.",
          "Targeting the US does not mean ignoring other markets.",
        ],
      },
      {
        heading: "The size of the gap",
        paragraphs: [
          "A channel with a $6 RPM and 80% US views might see a $1.50 RPM with 20% US views at the same view count. The difference is not the content; it is who is watching.",
          "Finance, insurance, and software channels see the widest gap because US advertisers in those categories bid aggressively. Entertainment channels see a smaller gap but still a meaningful one.",
        ],
      },
      {
        heading: "What shifts the mix",
        bullets: [
          "Using US spelling and US references in titles and scripts.",
          "Targeting US search queries instead of generic ones.",
          "Publishing at US peak hours.",
          "Covering US-specific topics: taxes, holidays, state rules.",
        ],
      },
      {
        heading: "Reading your own numbers",
        paragraphs: [
          "Open YouTube Studio, Analytics, Audience, and look at the top geographies. Compare that to the RPM in Revenue. If the US share is low and the RPM is low, the two are connected.",
          "Track the US share monthly. A shift from 30% to 50% is usually visible within two or three months of consistent US-targeted content.",
        ],
      },
      {
        heading: "The balance",
        paragraphs: [
          "Chasing US views exclusively can shrink total reach. The strongest channels keep a global audience and add US-specific content on top, so the high-value views grow without losing the volume that drives discovery.",
        ],
      },
    ],
  },
  {
    slug: "youtube-adsense-1099-mismatch",
    title: "What to Do When Your 1099 Does Not Match Your Records",
    excerpt:
      "The number on Google's 1099 rarely matches what you expected. Here is why, and how to reconcile it before you file.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "1099", "us-market"],
    readTime: "8 min read",
    accent: "#be123c",
    icon: Percent,
    content: [
      {
        paragraphs: [
          "Every February, US creators compare their 1099 to their bank deposits and find a gap. Sometimes it is a few dollars, sometimes it is thousands. Most of the time there is a simple explanation.",
          "The 1099 reports gross payments in the calendar year, not what landed in your account. Timing, fees, and currency conversion all create differences.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "The 1099 reports when Google paid, not when you earned.",
          "Platform fees are included in the gross amount.",
          "Currency conversion can create small differences.",
          "Report the 1099 amount even if your records differ.",
        ],
      },
      {
        heading: "The common causes",
        bullets: [
          "December earnings paid in January appear on next year's 1099.",
          "The 1099 includes the platform's cut, which never reaches you.",
          "Multiple revenue streams are combined into one form.",
          "Backup withholding appears in a separate box.",
        ],
      },
      {
        heading: "How to reconcile",
        paragraphs: [
          "Start with the AdSense payments report for the calendar year. Total the payments issued, not the earnings. That total should match the 1099 box 1 amount.",
          "If it does not, check for a payment issued in early January for December earnings. That payment belongs to the year it was issued, which is why the numbers drift.",
        ],
      },
      {
        heading: "What to report",
        paragraphs: [
          "Report the 1099 amount on Schedule C. If your own records show more income, report the higher number. If they show less, report the 1099 amount and deduct the difference as a platform fee or a timing adjustment with a note in your records.",
          "Never report less than the 1099 without a documented reason. The IRS receives the same form, and an unexplained gap is the fastest way to get a letter.",
        ],
      },
      {
        heading: "If the form is wrong",
        paragraphs: [
          "If the 1099 shows an amount you never received, contact Google through the AdSense support flow and request a correction. Keep the correspondence. If the correction does not arrive before you file, report the correct amount and attach an explanation.",
        ],
      },
    ],
  },
  {
    slug: "youtube-creator-health-insurance-us",
    title: "Health Insurance for US YouTube Creators",
    excerpt:
      "Losing employer coverage is the biggest hidden cost of going full-time. Here are the options, the deadlines, and the deduction that helps.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "insurance", "us-market"],
    readTime: "9 min read",
    accent: "#0f766e",
    icon: ShieldCheck,
    content: [
      {
        paragraphs: [
          "A creator who leaves a job loses employer health coverage, and the marketplace premium can be $400 to $900 a month for a single adult depending on age, state, and plan. That number belongs in the business plan, not the surprise column.",
          "The good news is that self-employed health insurance premiums are deductible, which softens the cost.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "COBRA is available for 18 months but usually costs the full premium.",
          "Marketplace plans have an annual open enrollment window.",
          "Premiums are deductible against self-employment income.",
          "A qualifying life event opens a special enrollment period.",
        ],
      },
      {
        heading: "The options",
        bullets: [
          "COBRA from a former employer, typically the most expensive.",
          "A marketplace plan through Healthcare.gov or a state exchange.",
          "A spouse's employer plan, if available.",
          "A plan through a professional association.",
          "A health sharing ministry, which is not insurance.",
        ],
      },
      {
        heading: "The deduction",
        paragraphs: [
          "The self-employed health insurance deduction lets you subtract premiums for yourself, your spouse, and dependents from your income. It is claimed on Schedule 1, not Schedule C, which matters because it does not reduce self-employment tax.",
          "The deduction is limited to your net self-employment income. If the channel earns less than the premiums, the excess cannot be deducted.",
        ],
      },
      {
        heading: "Timing the switch",
        paragraphs: [
          "Leaving a job is a qualifying life event, which opens a 60-day special enrollment window. Miss it and you wait for open enrollment, which runs from November 1 to January 15 in most states.",
          "If you are going full-time, price the plan before you quit. The premium changes the break-even point on your channel income, and it is better to know that number in advance.",
        ],
      },
      {
        heading: "Keeping records",
        paragraphs: [
          "Keep the monthly premium statements and the Form 1095-A from the marketplace. The 1095-A shows the premium and any advance tax credit, and it is required to reconcile the credit on your return.",
        ],
      },
    ],
  },
  {
    slug: "youtube-creator-retirement-us",
    title: "Retirement Accounts for US YouTube Creators",
    excerpt:
      "No employer means no 401(k) match. Here are the self-employed retirement options, the contribution limits, and which one fits a creator.",
    date: "2026-12-12",
    author: { name: "GoScript Team", role: "Editorial" },
    tags: ["youtube-monetization", "us-tax", "retirement", "us-market"],
    readTime: "9 min read",
    accent: "#4338ca",
    icon: PiggyBank,
    content: [
      {
        paragraphs: [
          "A creator with no employer has no 401(k) match, but the self-employed have options that are often better. A SEP IRA or a Solo 401(k) lets you contribute far more than a standard IRA.",
          "The contribution is deductible, which lowers both income tax and, in some structures, self-employment tax.",
        ],
      },
      {
        heading: "Key takeaways",
        bullets: [
          "A traditional or Roth IRA allows $7,000 in 2026, or $8,000 if 50 or older.",
          "A SEP IRA allows up to 25% of net self-employment income.",
          "A Solo 401(k) allows employee plus employer contributions.",
          "Contributions for a year can be made until the tax filing deadline.",
        ],
      },
      {
        heading: "The three main options",
        paragraphs: [
          "A traditional or Roth IRA is the simplest. You open it at any brokerage, contribute up to the annual limit, and choose your investments. The Roth version is taxed now and grows tax-free, which suits creators in low-income years.",
          "A SEP IRA is a simplified employer plan. You contribute a percentage of net self-employment income, up to a cap. It is easy to open and has no annual filing requirement until the balance is large.",
          "A Solo 401(k) allows the largest contributions because it combines an employee deferral with an employer profit-sharing contribution. It requires a plan document and, once the balance exceeds $250,000, an annual Form 5500.",
        ],
      },
      {
        heading: "Which one fits",
        bullets: [
          "Under $30,000 net: a Roth IRA is usually enough.",
          "$30,000 to $100,000 net: a SEP IRA is simple and effective.",
          "Above $100,000 net: a Solo 401(k) maximizes the contribution.",
          "Variable income: contribute in the high months, not monthly.",
        ],
      },
      {
        heading: "The deadline",
        paragraphs: [
          "You can contribute for a tax year until the filing deadline, which is April 15 of the following year, or later with an extension for some plan types. That gives you a window to reduce last year's tax bill after the year ends.",
          "Keep the contribution records with your tax file. The deduction is claimed on Schedule 1, and the brokerage will issue a Form 5498 in May confirming the amount.",
        ],
      },
    ],
  },
];
