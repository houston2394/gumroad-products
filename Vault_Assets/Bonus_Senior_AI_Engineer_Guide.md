# Bonus: How to Prompt Like a Senior AI Engineer 🧠

If you want the AI to sound like a $100k/yr senior marketer, you must communicate with it like one. The difference between generic output ("leverage synergistic solutions") and conversion-optimized copy is **Prompt Architecture**.

Here is the exact 4-part framework we use to engineer every prompt in the Vault. 

## The Framework: P.C.T.C.

### 1. Persona (The "Act As")
You must initialize the LLM's behavioral state. Do not just ask it to "write an email". Tell it *who* it is.
**Weak:** Write a sales email.
**Strong:** "You are an elite B2B Account Executive with a 15% cold email reply rate. You specialize in concise, non-salesy, plain-text emails that sound human."

### 2. Context (The "What & Why")
The AI knows nothing about your specific business until you tell it.
**Weak:** We sell CRM software.
**Strong:** "Our product is a CRM specifically designed for 1-2 person plumbing businesses. Our main value prop is that it takes less than 5 minutes to set up. Our biggest competitor is Jobber, but they are too complex and expensive."

### 3. Task (The "Do This")
Be hyper-specific about the deliverable structure.
**Weak:** Make it a 3-part sequence.
**Strong:** "Write a 3-touch sequence. Email 1: The personalized hook. Email 2: A 2-sentence case study bump. Email 3: The breakup/value-add."

### 4. Constraints (The "Do NOT Do This")
This is the most important part for marketing. You must forbid the AI from using its default "robotic" patterns.
**Weak:** Make it sound natural.
**Strong:** "CONSTRAINTS: Do not use the words 'synergy, unlock, revolutionize, elevate, or landscape'. Do not use emojis. Keep sentences under 15 words. Keep the entire email under 50 words. Do not use exclamation points."

---

## How to Customize The Vault Prompts
1.  **Duplicate the Database:** Open the Vault in Notion or Excel.
2.  **Fill the Variables:** Every prompt has bracketed variables like `[Target Audience]` or `[Product Name]`. 
3.  **Layer Your Own Context:** Before pasting the prompt into ChatGPT/Claude, add one sentence at the very beginning: "Attached is our brand voice guide/recent blog post. Read it and mimic the tone."
4.  **Iterate:** If the output is slightly off, do NOT ask the AI to "make it better". Tell it *exactly* what constraint it violated: "Too formal. Rewrite and strictly enforce the 'no corporate jargon' constraint."
