/**
 * Home page copy. Anything marked `draft: true` shows a [DRAFT: review]
 * label on the site until you rewrite it in your own words and flip it off.
 */

export const hero = {
  label: "// product-minded builder",
  headline: ["I write the spec.", "Then I ship the interface."],
  subline:
    "Technical product management on a GxP pharma platform by day. Designing and building product interfaces by night.",
  readout: [
    { key: "role", value: "technical pm trainee · gxp pharma" },
    { key: "looking for", value: "design engineer · frontend · ui/ux · apm" },
  ],
};

export const howIWork = {
  draft: false,
  steps: [
    {
      n: "01",
      title: "Spec",
      line: "I write user stories and acceptance criteria for a regulated product, so I start from the problem, not the screen.",
    },
    {
      n: "02",
      title: "Design",
      line: "Before I draw a screen, I pin down the facts and the flow: who acts, in what order, and what happens when a step fails.",
    },
    {
      n: "03",
      title: "Build",
      line: "I build the interface myself in Next.js and TypeScript, so the details in the spec survive into the product.",
    },
    {
      n: "04",
      title: "Ship",
      line: "I test against the acceptance criteria, demo it, and write down what I'd change next.",
    },
  ],
};

export const about = {
  draft: false,
  paragraphs: [
    "I'm a technical product management trainee on a GxP software platform for regulated pharma. Day to day, that means user stories, testing, demos and client implementations.",
    "Outside work, I design and build interfaces end to end. Veritrail draws on the regulated-lab software I work on; Tap to Paid explains what happens after you pay by UPI. I'm looking for design engineer, frontend, UI/UX and associate PM roles.",
  ],
  timeline: [
    {
      when: "2026",
      what: "technical product management trainee",
      where: "arcolab, now pivot path after a demerger",
      detail: "user stories · testing · demos · client implementations",
    },
    {
      when: "ongoing",
      what: "online mba",
      where: "jain university",
      detail: "in progress",
    },
  ],
};

export const contact = {
  line: "Hiring for a design engineer, frontend or APM role? Let's talk.",
};
