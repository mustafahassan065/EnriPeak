

export const SITE_URL = "https://www.enripeak.com";

/* Service page URLs — match the routes in app/sitemap.ts. */
export const S = {
  saas: { label: "Custom SaaS & Web Application Development", href: "/services/custom-saas-web-application-development" },
  cms: { label: "Enterprise CMS & Portal Development", href: "/services/enterprise-cms" },
  ecom: { label: "Headless & Composable E-commerce Development", href: "/services/headless-ecommerce" },
  redesign: { label: "Website Redesign & Performance Optimisation", href: "/services/website-redesign" },
  agents: { label: "AI Agents & Business Workflow Automation", href: "/services/ai-agents-automation" },
  chatbots: { label: "AI Chatbots & Conversational Assistants", href: "/services/ai-chatbots" },
  assistants: { label: "Custom AI Assistants & System Integrations", href: "/services/custom-ai-assistants" },
  data: { label: "AI-Powered Data & Document Intelligence", href: "/services/document-intelligence" },
} as const;

export type Block =
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "table"; head: string[]; rows: string[][] }
  | { type: "quote"; text: string }
  | { type: "callout"; title: string; text: string };

export type Insight = {
  slug: string;
  title: string; // H1
  seoTitle: string; // <title>
  metaDescription: string;
  excerpt: string;
  category: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string; // ISO, optional
  cover: { src: string; alt: string };
  keywords: string[];
  intro: string;
  blocks: Block[];
  faqs: { q: string; a: string }[];
  services: { label: string; href: string }[]; // shown in the CTA box
  ctaTitle: string;
  ctaText: string;
  related?: string[]; // optional slugs; otherwise automatic
};

/* ============================================================
   ARTICLES
   ============================================================ */

export const INSIGHTS: Insight[] = [
  /* ---------------------------------------------------------- 1 */
  {
    slug: "custom-software-vs-off-the-shelf-saas",
    title: "Custom Software vs Off-the-Shelf SaaS: Which Is Right for Your Business?",
    seoTitle: "Custom Software vs Off-the-Shelf SaaS: UK Guide | EnriPeak",
    metaDescription:
      "Custom software or off-the-shelf SaaS? Compare cost, flexibility, scalability and ownership, and learn when a UK business should build rather than buy.",
    excerpt:
      "Buying a subscription is quick. Building your own system is a bigger commitment. Here is how to tell which one actually suits your business.",
    category: "Custom Software",
    date: "2026-12-06",
    cover: {
      src: "/images/insights/custom-software-vs-saas.jpg",
      alt: "Business owner comparing a standard software subscription with a custom-built web application on a laptop",
    },
    keywords: ["custom software vs off the shelf", "custom software development UK", "build vs buy software", "bespoke software for business"],
    intro:
      "Almost every growing business reaches the same question: do we keep adapting to a ready-made tool, or do we build software around the way we actually work? Neither answer is right for everyone. This guide explains both options plainly, compares them honestly and gives you a practical way to decide.",
    blocks: [
      { type: "h2", text: "What off-the-shelf SaaS actually means" },
      {
        type: "p",
        text: "Off-the-shelf software, usually delivered as SaaS (software as a service), is a finished product that many businesses use at once. You sign up, pay a subscription, usually per user or per tier, and the supplier handles hosting, updates and security. Accounting packages, CRMs, project tools and booking systems are typical examples.",
      },
      {
        type: "p",
        text: "The product is built for the average customer in a market. That is its strength, because it is proven and quick to start, and also its limit, because your business is not exactly average.",
      },
      { type: "h2", text: "What custom software means" },
      {
        type: "p",
        text: "Custom software is designed and built around your specific processes, users and goals. It can be a customer portal, an internal operations tool, a booking platform or a complete SaaS product of your own. It does not mean inventing every part from nothing. Good custom builds use established frameworks, cloud services and third-party components, and focus the bespoke effort on the parts that are unique to you.",
      },
      {
        type: "p",
        text: "If you want to see what this looks like in practice, our [Custom SaaS & Web Application Development](" + S.saas.href + ") service covers the typical scope.",
      },
      { type: "h2", text: "Side-by-side comparison" },
      {
        type: "table",
        head: ["Factor", "Off-the-shelf SaaS", "Custom software"],
        rows: [
          ["Time to start", "Days or weeks", "Months, depending on scope"],
          ["Upfront cost", "Low", "Higher, as you fund the build"],
          ["Running cost", "Recurring subscription, often rising with users", "Hosting, maintenance and improvements"],
          ["Fit to your process", "You adapt to the tool", "The tool adapts to you"],
          ["Flexibility", "Limited to what the supplier offers", "Limited mainly by budget and priorities"],
          ["Ownership and control", "Supplier owns the product and roadmap", "You can own the code and roadmap, subject to your contract"],
          ["Integrations", "Whatever the supplier supports", "Built to your exact systems"],
          ["Risk", "Supplier changes pricing or features", "Build quality and delivery risk"],
        ],
      },
      { type: "h2", text: "Where off-the-shelf SaaS works well" },
      {
        type: "ul",
        items: [
          "**Common needs.** Accounting, email, payroll and basic CRM are solved problems. Rebuilding them rarely makes sense.",
          "**Speed.** You can start using it immediately and learn what you need as you go.",
          "**Predictable support.** A supplier with many customers has already found and fixed many problems.",
          "**Low initial risk.** You can often cancel if it does not work out.",
        ],
      },
      { type: "h3", text: "Where it starts to hurt" },
      {
        type: "ul",
        items: [
          "Staff build spreadsheets and manual workarounds around gaps in the tool.",
          "You pay for features you never use, or for extra seats as you grow.",
          "Data ends up spread across several tools that do not talk to each other.",
          "Something your customers want cannot be done because the product does not allow it.",
        ],
      },
      { type: "h2", text: "Where custom software works well" },
      {
        type: "ul",
        items: [
          "**Your process is your advantage.** If how you quote, schedule, onboard or deliver is what sets you apart, forcing it into a generic template can dilute it.",
          "**You need several systems to work as one.** A custom layer can connect tools and present one clear view.",
          "**You are building a product.** If the software is what you sell, off-the-shelf is usually not an option.",
          "**Complex roles and permissions.** Customers, staff and partners often need to see different things.",
        ],
      },
      { type: "h3", text: "Where it can go wrong" },
      {
        type: "ul",
        items: [
          "Vague requirements lead to scope growth and disappointment.",
          "You take on responsibility for maintenance, security updates and hosting, directly or through your developer.",
          "Building something that an existing product already does well wastes budget.",
        ],
      },
      { type: "h2", text: "Cost: think in years, not months" },
      {
        type: "p",
        text: "Comparing a monthly subscription with a build quote is misleading, because they are paid for differently. A fairer comparison looks at the total cost over three to five years. Ask yourself:",
      },
      {
        type: "ul",
        items: [
          "How will subscription costs change as your team and customer numbers grow?",
          "How many staff hours are currently lost to workarounds, double entry or chasing information?",
          "What do the integrations, add-ons and consultants around the SaaS tool cost?",
          "For custom software, what will hosting, maintenance and future changes cost after launch?",
        ],
      },
      {
        type: "callout",
        title: "A note on numbers",
        text: "We have deliberately not quoted typical prices here. Costs vary enormously with scope, and a figure without context would mislead you. Any serious supplier should give you an estimate based on your actual requirements.",
      },
      { type: "h2", text: "Flexibility, scalability and ownership" },
      { type: "h3", text: "Flexibility" },
      {
        type: "p",
        text: "With SaaS, you work within the supplier’s roadmap. Custom software changes when you decide it should, although each change has a cost.",
      },
      { type: "h3", text: "Scalability" },
      {
        type: "p",
        text: "Most mature SaaS products scale well technically, but your costs scale with them. Custom software scales as far as it was designed to, so it is worth discussing expected growth with your developer at the start.",
      },
      { type: "h3", text: "Ownership" },
      {
        type: "p",
        text: "Ownership has two parts: your data and the software itself. With SaaS, check how you can export your data if you leave. With custom software, agree in writing who owns the code, where it is hosted and what happens if you change supplier.",
      },
      { type: "h2", text: "The hybrid option most businesses overlook" },
      {
        type: "p",
        text: "This is not always either/or. Many businesses keep standard tools for standard jobs and build custom software only where it matters, such as a customer-facing portal or a system that joins their tools together. This keeps the build small and the risk lower. A [custom web portal](/insights/custom-web-portal-for-business) is a common example.",
      },
      { type: "h2", text: "When to seriously consider custom software" },
      {
        type: "ul",
        items: [
          "Your team has built regular workarounds around a tool, and they are growing.",
          "You have outgrown the tool’s limits on users, data or workflows.",
          "Your processes give you a competitive edge that off-the-shelf software cannot support.",
          "You need to give customers or partners secure, branded access to your data.",
          "The recurring costs of several overlapping tools are approaching what a tailored system would cost.",
        ],
      },
      { type: "h2", text: "A practical way to decide" },
      {
        type: "ol",
        items: [
          "**Write down the process.** Describe, step by step, what you need the software to do.",
          "**Check existing tools honestly.** Trial two or three, and note what they cannot do.",
          "**Count the cost of the gaps.** Estimate the staff time and lost opportunities.",
          "**Consider a hybrid.** Could standard tools cover most of it, with a small custom piece for the rest?",
          "**Start small if you build.** A focused first release teaches you more than a large specification.",
        ],
      },
      {
        type: "quote",
        text: "Buy what is common. Build what makes you different.",
      },
    ],
    faqs: [
      {
        q: "Is custom software always more expensive than SaaS?",
        a: "Upfront, usually yes. Over several years the picture can change, because subscription costs grow with users and you may be paying for workarounds. The right comparison is total cost over three to five years, based on your own requirements.",
      },
      {
        q: "How long does custom software take to build?",
        a: "It depends entirely on scope. A focused tool can take far less time than a platform with many user roles and integrations. A good supplier will agree a timeline once the scope is clear, not before.",
      },
      {
        q: "Can I start with SaaS and move to custom software later?",
        a: "Yes, and many businesses do. Check that you can export your data in a usable format, as that makes a later move much easier.",
      },
      {
        q: "Who owns custom software once it is built?",
        a: "That depends on your contract. Agree ownership of the code, hosting arrangements and access to the source in writing before work starts.",
      },
      {
        q: "Is custom software secure?",
        a: "It can be, but security comes from how it is built and maintained rather than from being custom. Ask about authentication, access control, backups and how updates are handled. If it processes personal data, UK GDPR applies, so take advice where needed.",
      },
    ],
    services: [S.saas, S.cms],
    ctaTitle: "Not sure whether to build or buy?",
    ctaText:
      "Tell us what you need the software to do. On a free discovery call we will give you an honest view, including when an existing tool is the better choice.",
  },

  /* ---------------------------------------------------------- 2 */
  {
    slug: "ai-workflow-automation-uk-businesses",
    title: "How AI Workflow Automation Can Reduce Repetitive Work in UK Businesses",
    seoTitle: "AI Workflow Automation for UK Businesses: A Practical Guide",
    metaDescription:
      "How AI workflow automation works, how it differs from traditional automation, and where UK SMEs can use it to cut repetitive admin safely.",
    excerpt:
      "Copying data, chasing approvals and sorting inboxes quietly consume hours every week. Here is how AI-powered workflows can take that on, with people still in control.",
    category: "AI Automation",
    date: "2026-12-05",
    cover: {
      src: "/images/insights/ai-workflow-automation.jpg",
      alt: "Operations team reviewing an automated business workflow with approval steps on a dashboard",
    },
    keywords: ["AI workflow automation UK", "business process automation UK", "AI automation for SMEs", "reduce repetitive work"],
    intro:
      "Most businesses have tasks that nobody enjoys and everybody does: re-typing details between systems, sorting enquiries, preparing the same report every week. AI workflow automation aims to take over that repeatable work. This guide explains what it is, where it helps, where it does not, and how to introduce it sensibly.",
    blocks: [
      { type: "h2", text: "What AI workflow automation means" },
      {
        type: "p",
        text: "A workflow is simply a series of steps that turns an input into an outcome: an enquiry arrives and becomes a qualified lead, an invoice arrives and becomes a recorded payment. Automation means software performs some or all of those steps. AI workflow automation adds an AI model that can read, interpret and make limited decisions, so it can cope with the untidy information real businesses deal with, such as emails and documents.",
      },
      { type: "h2", text: "Traditional automation vs AI-powered automation" },
      {
        type: "table",
        head: ["", "Traditional automation", "AI-powered automation"],
        rows: [
          ["Works from", "Fixed rules (if this, then that)", "Rules plus interpretation of content"],
          ["Handles", "Structured, predictable data", "Emails, documents, free text"],
          ["When something unexpected happens", "Stops or fails", "Can make a reasoned judgement, or hand over to a person"],
          ["Setup", "Simpler and more predictable", "Needs careful testing and limits"],
          ["Best for", "Clear, repeatable steps", "Repeatable steps that include some judgement"],
        ],
      },
      {
        type: "p",
        text: "Traditional automation is still the right choice when the steps are clear and the data is tidy. It is cheaper, simpler and more predictable. AI earns its place when the input is messy.",
      },
      { type: "h2", text: "Repetitive processes that are often good candidates" },
      {
        type: "ul",
        items: [
          "**Enquiry handling.** Reading incoming messages, extracting key details, routing them to the right person and drafting a first reply.",
          "**Document processing.** Pulling figures and names from invoices, forms or contracts into your systems.",
          "**Reporting.** Collecting data from several tools and preparing a regular summary.",
          "**Onboarding.** Creating accounts, sending welcome information and chasing missing documents.",
          "**Support triage.** Categorising requests and flagging urgent ones.",
          "**Internal admin.** Booking, reminders, status updates and follow-ups.",
        ],
      },
      { type: "h2", text: "How an AI workflow operates" },
      {
        type: "p",
        text: "Though details vary, most workflows follow the same pattern:",
      },
      {
        type: "ol",
        items: [
          "**Trigger.** Something starts the process, such as an email arriving or a form being submitted.",
          "**Understand.** The AI reads the content and pulls out what matters.",
          "**Decide.** Within rules you define, it chooses the next step, for example which team should handle the request.",
          "**Act.** It updates a system, drafts a message or prepares a document, using only the tools and permissions it has been given.",
          "**Review.** Where a mistake would matter, the workflow pauses for a person to approve.",
          "**Record.** Every run is logged, so you can see what happened and why.",
        ],
      },
      {
        type: "p",
        text: "Systems that can carry out several of these steps on their own are often called AI agents. If you are unsure how they differ from chatbots, see our guide to [AI chatbots vs AI agents](/insights/ai-chatbots-vs-ai-agents).",
      },
      { type: "h2", text: "Human approval and oversight" },
      {
        type: "p",
        text: "AI models can make mistakes, and a confident wrong answer can cause real problems. Good workflow design therefore decides in advance which steps may run unattended and which need a person. A sensible rule of thumb: low-risk, easily reversed steps can be automatic, while anything involving money, legal commitments, personal data or customer-facing promises should be reviewed.",
      },
      {
        type: "callout",
        title: "Build the checks in from the start",
        text: "Approval points, activity logs and clear permissions are much easier to design at the beginning than to add after something has gone wrong.",
      },
      { type: "h2", text: "Implementation considerations" },
      { type: "h3", text: "Start with one well-defined process" },
      {
        type: "p",
        text: "Pick a process that is frequent, clearly defined and low-risk. Prove it works before expanding. Trying to automate everything at once is the commonest way for projects to stall.",
      },
      { type: "h3", text: "Check your tools and data" },
      {
        type: "p",
        text: "Automation is only as good as the information it receives and the systems it can connect to. Check whether your tools offer APIs or other supported connections, and whether your data is consistent enough to work with.",
      },
      { type: "h3", text: "Handle personal data responsibly" },
      {
        type: "p",
        text: "If a workflow processes personal data, UK GDPR applies. Think about what data the AI sees, where it is processed, how long it is kept and who can access the logs. Take proper advice if you are unsure.",
      },
      { type: "h3", text: "Test and monitor" },
      {
        type: "p",
        text: "Test with real, awkward examples before launch, then monitor results afterwards. Models and business processes both change over time.",
      },
      { type: "h2", text: "When should a business consider automation?" },
      {
        type: "ul",
        items: [
          "A task is done many times a week in much the same way.",
          "Work regularly waits because it depends on one person being available.",
          "Staff re-enter the same information in more than one system.",
          "Errors creep in because of manual copying.",
          "Your team’s time is going on admin rather than the work you hired them for.",
        ],
      },
      {
        type: "p",
        text: "It is equally useful to know when not to automate: a process that is rare, constantly changing or has high stakes and unclear rules is often better left to people. Our [AI Agents & Business Workflow Automation](" + S.agents.href + ") service starts by checking exactly that.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between automation and AI automation?",
        a: "Traditional automation follows fixed rules and works best with structured data. AI automation adds a model that can interpret messy content such as emails and documents, and make limited decisions within boundaries you set.",
      },
      {
        q: "Will AI automation replace my staff?",
        a: "The practical aim for most small and medium-sized businesses is to remove repetitive admin so people can spend time on work needing judgement and relationships. People still review the steps that matter.",
      },
      {
        q: "Is it suitable for a small business?",
        a: "Often, yes, particularly where a small team loses time to repetitive tasks. Starting with a single process keeps cost and risk manageable.",
      },
      {
        q: "Is it safe to let AI handle customer or personal data?",
        a: "It can be, if designed carefully. You need to control what data the AI can see, where it is processed and how it is logged, and comply with UK GDPR. Seek advice for your own situation.",
      },
      {
        q: "How do I know whether a process is worth automating?",
        a: "Look at how often it happens, how long it takes, how clearly it can be described and what a mistake would cost. Frequent, well-defined, low-risk tasks are usually the best place to start.",
      },
    ],
    services: [S.agents, S.assistants],
    ctaTitle: "Which of your tasks could be automated?",
    ctaText:
      "Tell us what piles up and which tools you use. On a free discovery call we will tell you what is worth automating, where a person should approve, and what is better left alone.",
  },

  /* ---------------------------------------------------------- 3 */
  {
    slug: "ai-chatbots-vs-ai-agents",
    title: "AI Chatbots vs AI Agents: What’s the Difference for Businesses?",
    seoTitle: "AI Chatbots vs AI Agents: What’s the Difference? | EnriPeak",
    metaDescription:
      "AI chatbots answer questions; AI agents complete tasks. Learn the differences, risks and use cases to decide what your business actually needs.",
    excerpt:
      "The terms are often used as if they mean the same thing. They do not. Here is a plain-English guide to what each one does and when to choose it.",
    category: "AI Assistants",
    date: "2026-12-04",
    cover: {
      src: "/images/insights/ai-chatbots-vs-ai-agents.jpg",
      alt: "Illustration contrasting a customer chat window with an automated multi-step task workflow",
    },
    keywords: ["AI chatbots vs AI agents", "AI chatbot for business UK", "what is an AI agent", "chatbot or AI agent"],
    intro:
      "“Chatbot”, “assistant” and “agent” are used interchangeably in marketing, which makes it hard to know what you would actually be buying. The distinction matters, because the two do different jobs, carry different risks and cost different amounts to build and run.",
    blocks: [
      { type: "h2", text: "What is an AI chatbot?" },
      {
        type: "p",
        text: "An AI chatbot is a conversational interface. A person asks a question or makes a request in everyday language, and it responds. Modern chatbots use language models, so they can understand varied phrasing and give natural replies, often drawing on your own content such as help pages, product information or policies.",
      },
      {
        type: "p",
        text: "In its simplest form, a chatbot talks. It answers, explains and guides. It may hand a conversation to a person or collect details, but it does not carry out wider business tasks on its own.",
      },
      { type: "h2", text: "What is an AI agent?" },
      {
        type: "p",
        text: "An AI agent is software that uses an AI model to work towards a goal across several steps. It can read information, decide what to do next and take actions in connected tools, such as updating a record, drafting an email or preparing a report, within the permissions you give it.",
      },
      {
        type: "p",
        text: "The key difference is action. A chatbot’s main output is a reply. An agent’s output is a completed piece of work.",
      },
      { type: "h2", text: "The main differences" },
      {
        type: "table",
        head: ["", "AI chatbot", "AI agent"],
        rows: [
          ["Main purpose", "Conversation and answers", "Completing tasks"],
          ["Typical output", "A reply", "An action or finished work"],
          ["Interaction", "Usually a person chatting", "Often runs in the background"],
          ["Tool access", "Limited or none", "Connected to business systems"],
          ["Complexity", "Lower", "Higher"],
          ["Main risk", "Giving a wrong or misleading answer", "Taking a wrong action"],
          ["Oversight needed", "Content review, escalation paths", "Permissions, approvals, logging"],
        ],
      },
      { type: "h2", text: "Business use cases for chatbots" },
      {
        type: "ul",
        items: [
          "Answering common customer questions about services, opening hours or delivery.",
          "Helping website visitors find the right product or information.",
          "Qualifying enquiries by asking a few questions before passing them to your team.",
          "Providing staff with quick answers from internal policies and documents.",
        ],
      },
      { type: "h2", text: "Business use cases for agents" },
      {
        type: "ul",
        items: [
          "Reading incoming enquiries, extracting details, updating a CRM and drafting a response for approval.",
          "Collecting information from several systems and preparing a weekly report.",
          "Processing documents, checking them against rules and flagging exceptions.",
          "Managing routine multi-step admin such as onboarding or follow-ups.",
        ],
      },
      {
        type: "p",
        text: "Many of these overlap with what we describe in our guide to [AI workflow automation](/insights/ai-workflow-automation-uk-businesses).",
      },
      { type: "h2", text: "Limitations and risks" },
      { type: "h3", text: "Chatbots" },
      {
        type: "ul",
        items: [
          "They can produce confident but incorrect answers, especially if they are not limited to your verified content.",
          "They can mislead customers about prices, policies or availability if poorly set up.",
          "Conversation logs may contain personal data, so UK GDPR considerations apply.",
        ],
      },
      { type: "h3", text: "Agents" },
      {
        type: "ul",
        items: [
          "A wrong decision can become a wrong action, such as sending the wrong email or changing the wrong record.",
          "Broader tool access means a bigger impact if something goes wrong, so permissions must be tightly scoped.",
          "They are harder to test, because there are more possible paths.",
          "Someone must remain accountable for what they do.",
        ],
      },
      {
        type: "callout",
        title: "The common safeguard",
        text: "For both, limit what the system can see and do, keep a record of what it did, and put a person in the loop wherever a mistake would be costly.",
      },
      { type: "h2", text: "When a chatbot is enough" },
      {
        type: "p",
        text: "Choose a chatbot when the main problem is answering questions, particularly repeated ones. If your team keeps replying to the same ten questions, a well-built [AI chatbot](" + S.chatbots.href + ") trained on your approved content may be all you need. It is simpler to build, easier to test and lower risk.",
      },
      { type: "h2", text: "When an agent makes more sense" },
      {
        type: "p",
        text: "Choose an agent when the problem is a process, not a question: work that moves through several steps and systems and currently relies on people to push it along. If you find the work lies in what happens after the conversation, an [AI agent](" + S.agents.href + ") is more likely to be the right tool.",
      },
      { type: "h2", text: "Can they work together?" },
      {
        type: "p",
        text: "Yes, and often they should. A chatbot can be the friendly front door, answering questions and collecting details. Behind it, an agent can take those details and complete the follow-up work: creating the record, booking the appointment or preparing the quote for review. The chatbot handles the conversation, the agent handles the task.",
      },
      { type: "h2", text: "A quick way to choose" },
      {
        type: "ol",
        items: [
          "Is the problem mainly people needing answers? Start with a chatbot.",
          "Is the problem mainly work being slow or manual after the question is answered? Consider an agent.",
          "Is it both? Start with whichever is simpler and add the other later.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is an AI agent just a smarter chatbot?",
        a: "Not quite. A chatbot is built around conversation. An agent is built around completing tasks and may not involve a conversation at all. Some systems combine both.",
      },
      {
        q: "Which is cheaper to build?",
        a: "In general a chatbot is simpler and cheaper, because it has fewer integrations and fewer ways to go wrong. Actual cost depends on scope, so ask for an estimate based on your own requirements.",
      },
      {
        q: "Can a chatbot give wrong answers?",
        a: "Yes. Limiting it to verified content, testing it properly and giving customers an easy route to a real person all reduce the risk.",
      },
      {
        q: "Do AI agents act without human approval?",
        a: "Only if they are designed that way. Well-designed agents pause for approval on sensitive steps and log what they do.",
      },
      {
        q: "Should I start with a chatbot or an agent?",
        a: "Start with the problem. Answering repeated questions points to a chatbot. Slow, multi-step manual work points to an agent.",
      },
    ],
    services: [S.chatbots, S.agents],
    ctaTitle: "Unsure which one you need?",
    ctaText:
      "Describe the problem and we will tell you honestly whether a chatbot, an agent or neither is the right answer.",
  },

  /* ---------------------------------------------------------- 4 */
  {
    slug: "custom-web-portal-for-business",
    title: "When Does Your Business Need a Custom Web Portal?",
    seoTitle: "Custom Web Portal Development: When Do You Need One?",
    metaDescription:
      "What a custom web portal is, which problems it solves, and how it differs from a website or off-the-shelf software. A guide for UK businesses.",
    excerpt:
      "If customers, staff or suppliers keep emailing for information they should be able to find themselves, a portal may be the answer. Here is how to know.",
    category: "Web Portals",
    date: "2026-12-03",
    cover: {
      src: "/images/insights/custom-web-portal.jpg",
      alt: "Secure customer portal dashboard showing orders, documents and account information on a desktop screen",
    },
    keywords: ["custom web portal development", "customer portal for business UK", "employee portal", "supplier portal"],
    intro:
      "Many businesses answer the same requests all day: “Where is my order?”, “Can you resend that document?”, “What is the status of my job?”. A web portal gives people secure, self-service access to the information and actions they need. This guide explains when a custom portal is worth building and when something simpler will do.",
    blocks: [
      { type: "h2", text: "What is a custom web portal?" },
      {
        type: "p",
        text: "A web portal is a secure, logged-in area where specific groups of people can view information and do things. Unlike a public website, which shows the same content to everyone, a portal shows each user what is relevant to them: their orders, documents, tasks or reports. A custom portal is built around your processes and data rather than assembled from a generic template.",
      },
      { type: "h2", text: "Problems a portal commonly solves" },
      {
        type: "ul",
        items: [
          "Repeated status enquiries by phone and email.",
          "Documents shared through email attachments, with no clear current version.",
          "Information held in several systems, so nobody has the full picture.",
          "Manual data entry by staff for details customers could enter themselves.",
          "Difficulty controlling who can see what.",
        ],
      },
      { type: "h2", text: "Types of portal" },
      { type: "h3", text: "Customer portals" },
      {
        type: "p",
        text: "Let customers log in to view orders, invoices, bookings or project progress, download documents, raise requests and update their details. They suit businesses with ongoing relationships, such as service providers, wholesalers and subscription businesses.",
      },
      { type: "h3", text: "Employee portals" },
      {
        type: "p",
        text: "Give staff one place for internal tools, policies, forms, requests and dashboards. They are particularly helpful when teams are spread across locations or use many disconnected systems.",
      },
      { type: "h3", text: "Supplier and partner portals" },
      {
        type: "p",
        text: "Allow suppliers, agents or distributors to submit orders, upload compliance documents, check stock or track payments, with access limited to what each partner should see.",
      },
      { type: "h3", text: "Dashboards and centralised access" },
      {
        type: "p",
        text: "Many portals include dashboards that pull together information from several systems, so people can see what matters at a glance rather than logging in to five different tools.",
      },
      { type: "h2", text: "Portal vs ordinary website" },
      {
        type: "table",
        head: ["", "Ordinary website", "Custom web portal"],
        rows: [
          ["Audience", "Anyone", "Specific, logged-in users"],
          ["Content", "Same for everyone", "Personalised to each user or role"],
          ["Main purpose", "Inform and attract", "Serve and enable self-service"],
          ["Data", "Mostly static content", "Live, often connected to business systems"],
          ["Security needs", "Standard", "Authentication, roles and permissions"],
        ],
      },
      {
        type: "p",
        text: "If you only need to publish information, a website is enough. A portal becomes relevant when people need to log in to see or do something specific to them. Some businesses combine both: a public site and a portal under one brand.",
      },
      { type: "h2", text: "Portal vs off-the-shelf software" },
      {
        type: "p",
        text: "Some off-the-shelf products include customer or partner portals. If one fits your process, it is often the quickest route. A custom portal makes sense when you need it to match your workflow, connect to your particular systems, carry your branding or handle unusual user roles. We explore the wider trade-offs in [Custom Software vs Off-the-Shelf SaaS](/insights/custom-software-vs-off-the-shelf-saas).",
      },
      { type: "h2", text: "Signs you may need a custom portal" },
      {
        type: "ul",
        items: [
          "Your team spends noticeable time answering routine status or document requests.",
          "Customers or partners ask for self-service access.",
          "You share sensitive files by email and want better control.",
          "Different groups need different views of the same data.",
          "Existing tools do not connect, and staff bridge the gaps by hand.",
        ],
      },
      { type: "h2", text: "Important development considerations" },
      { type: "h3", text: "Users and roles" },
      {
        type: "p",
        text: "Start by listing who will use the portal and what each group needs to see and do. Getting roles and permissions right early prevents costly rework.",
      },
      { type: "h3", text: "Security and data protection" },
      {
        type: "p",
        text: "Portals hold private information, so they need proper authentication, access control, secure hosting and backups. If personal data is involved, UK GDPR applies, so consider what you store, who can see it and how long you keep it.",
      },
      { type: "h3", text: "Integration with existing systems" },
      {
        type: "p",
        text: "The portal’s value often comes from connecting to your CRM, accounting or operations systems. Check which of them offer APIs, as this affects scope.",
      },
      { type: "h3", text: "Usability and accessibility" },
      {
        type: "p",
        text: "A portal people find confusing will not be used. Design for clarity, mobile access and accessibility from the start.",
      },
      { type: "h3", text: "Content management and maintenance" },
      {
        type: "p",
        text: "Decide who will update content, add users and handle support after launch. Where non-technical staff need to manage content, an [Enterprise CMS & Portal](" + S.cms.href + ") approach can help. For portals with complex logic and workflows, [Custom SaaS & Web Application Development](" + S.saas.href + ") is usually the better fit.",
      },
      { type: "h3", text: "Start with a focused first version" },
      {
        type: "p",
        text: "Launch with the features that remove the most manual work, learn from real use, then expand.",
      },
    ],
    faqs: [
      {
        q: "What is the difference between a web portal and a website?",
        a: "A website is generally public and shows the same content to everyone. A portal requires users to log in and shows personalised information and actions.",
      },
      {
        q: "Can a portal connect to my existing software?",
        a: "Often, yes, where your existing tools provide an API or another supported way to connect. This should be checked early.",
      },
      {
        q: "Is a customer portal secure?",
        a: "It can be, if built and maintained properly, with strong authentication, role-based access and secure hosting. If it handles personal data, UK GDPR obligations apply.",
      },
      {
        q: "How long does a portal take to build?",
        a: "It depends on the number of user types, features and integrations. A focused first version takes less time than a full platform, and a timeline should be agreed once scope is defined.",
      },
      {
        q: "Do I need a custom portal, or will an off-the-shelf one do?",
        a: "If an existing product matches your process and costs, it may be enough. Custom makes sense when you need specific workflows, integrations, branding or access rules.",
      },
    ],
    services: [S.saas, S.cms],
    ctaTitle: "Thinking about a portal for your business?",
    ctaText:
      "Tell us who needs access and what they need to do. On a free discovery call we will help you decide what to build first, and whether a portal is the right move at all.",
  },
];

/* ============================================================
   HELPERS
   ============================================================ */

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function getAllInsights(): Insight[] {
  return [...INSIGHTS].sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getInsightBySlug(slug: string): Insight | undefined {
  return INSIGHTS.find((a) => a.slug === slug);
}

export function getRelatedInsights(slug: string, count = 3): Insight[] {
  const current = getInsightBySlug(slug);
  if (!current) return [];
  const explicit = (current.related ?? [])
    .map((s) => getInsightBySlug(s))
    .filter((a): a is Insight => Boolean(a) && a!.slug !== slug);
  const others = getAllInsights().filter((a) => a.slug !== slug && !explicit.includes(a));
  // same category first, then the rest
  others.sort((a, b) => Number(b.category === current.category) - Number(a.category === current.category));
  return [...explicit, ...others].slice(0, count);
}

function stripMarkup(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "");
}

export function getPlainText(a: Insight): string {
  const parts: string[] = [a.intro];
  for (const b of a.blocks) {
    if ("text" in b) parts.push(b.text);
    if (b.type === "ul" || b.type === "ol") parts.push(...b.items);
    if (b.type === "table") parts.push(...b.head, ...b.rows.flat());
    if (b.type === "callout") parts.push(b.title);
  }
  for (const f of a.faqs) parts.push(f.q, f.a);
  return stripMarkup(parts.join(" "));
}

export function getReadingTime(a: Insight): number {
  const words = getPlainText(a).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function getToc(a: Insight): { id: string; text: string }[] {
  const items = a.blocks
    .filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: slugify(b.text), text: b.text }));
  if (a.faqs.length) items.push({ id: "faq", text: "Frequently asked questions" });
  return items;
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}