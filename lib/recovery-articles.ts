import type { Article } from "@/lib/articles";

const shared = {
  author: "Hamza Bouhouch",
  publishedDate: "2026-07-10",
  updatedDate: "2026-08-10",
  image: "/images/articles/business-tool-guides.svg",
  imageAlt: "Abstract illustration of documents, messages, links, and calculations moving through a browser-tool workflow.",
  indexable: true
};

export const recoveryArticles: Article[] = [
  {
    ...shared,
    title: "How to Create a WhatsApp Link for Your Business",
    slug: "how-to-create-a-whatsapp-link-for-business",
    description: "Build a WhatsApp click-to-chat URL, encode a useful draft message, test the destination, and publish it without exposing sensitive information.",
    category: "small-business-automation",
    readingTime: "7 min read",
    tags: ["WhatsApp", "Customer Contact", "Small Business"],
    seoTitle: "How to Create a WhatsApp Link for Your Business | WorkflowTools.space",
    metaDescription: "Create a WhatsApp click-to-chat link with the correct international number, optional message, testing checklist, and safe placement advice.",
    rssDescription: "A practical guide to building, encoding, testing, and publishing a WhatsApp click-to-chat link.",
    internalLinks: ["how-to-use-utm-links-to-track-campaigns"],
    related: ["how-to-use-utm-links-to-track-campaigns", "how-to-make-an-invoice-online-for-free"],
    toolLinks: [
      { href: "/tools/whatsapp-link-generator", label: "WhatsApp Link Generator" },
      { href: "/tools/qr-code-generator", label: "QR Code Generator" }
    ],
    sections: [
      {
        heading: "The link format in one minute",
        body: [
          "A WhatsApp click-to-chat link opens a conversation with a specific number. The visitor still decides whether to send the message. That distinction matters: the link is a contact shortcut, not an automated messaging system.",
          "The number is written in international format with digits only. An optional message is added as a URL-encoded query value so spaces, punctuation, ampersands, and non-English characters do not break the address."
        ],
        codeBlock: "https://wa.me/212600000000?text=Hello%20I%20would%20like%20to%20ask%20about%20availability"
      },
      {
        heading: "Prepare the number before you generate anything",
        body: [
          "Start from the number that actually receives business conversations. Write the country code followed by the local number, then remove the plus sign, spaces, brackets, and hyphens. Do not guess whether a leading local zero stays in the number; confirm the international representation used by the account.",
          "This is also the right moment to decide whether the number should be public. A personal number published on a website can be copied, indexed, and reused outside the original context. If contact volume matters, a dedicated business number is easier to manage."
        ],
        bullets: [
          "Correct shape: country code + subscriber number, digits only.",
          "Do not include extensions or labels such as 'office'.",
          "Open the account in WhatsApp and confirm the recipient before publishing the link."
        ]
      },
      {
        heading: "Write a draft that helps both sides",
        body: [
          "A useful prefilled message gives the visitor enough context to start. For a repair service, for example, 'Hello, I would like to ask about an appointment this week' is more useful than 'Hi'. The customer can edit the draft, so keep it short rather than trying to turn a chat message into a full intake form.",
          "Never prefill passwords, card details, identity numbers, medical information, or other sensitive material. A URL can be copied into history, analytics systems, screenshots, or support logs before the user ever presses Send."
        ],
        callout: {
          label: "Good default",
          text: "Ask for the topic, not the secret. A draft can say 'I need help with order ABC-123' instead of requesting payment or account credentials."
        }
      },
      {
        heading: "Test the actual published path",
        body: [
          "Generate the URL, open it on a phone, and verify the recipient and draft text. If desktop visitors matter, repeat the test with WhatsApp Web or the desktop application available. Then publish the button or link and test that rendered element again rather than assuming the CMS preserved the URL unchanged.",
          "When a link fails, isolate the two moving parts. First remove the message and test only the number. If that works, the number is probably valid and the issue is encoding or copied punctuation in the text value."
        ],
        bullets: [
          "Check one digit at a time against the intended account.",
          "Test punctuation, line breaks, emoji, and non-English text if you use them.",
          "Use a descriptive button label such as 'Ask about availability on WhatsApp' instead of displaying the raw URL.",
          "State realistic response hours if the channel is not monitored continuously."
        ]
      },
      {
        heading: "Where a WhatsApp link fits in a customer journey",
        body: [
          "A contact link works best where the next action is conversational: a product availability question, a booking clarification, a quote request, or a pre-sales question. It is weaker for structured data collection that needs required fields, consent records, attachments, or reliable routing; a form is usually better for those jobs.",
          "You can also turn the final link into a QR code for printed material. If you do, place a short explanation beside the code and test the final print size. The QR code should point to the same stable WhatsApp URL you already verified."
        ]
      },
      {
        heading: "Final publication checklist",
        body: [
          "Before sharing the link widely, confirm the destination one last time and save the approved URL somewhere your team can find it. If the number changes later, update every placement rather than relying on redirects you do not control.",
          "The generator on this site builds the link locally in the browser. It does not send the drafted message. The sensitive step begins when the visitor opens WhatsApp, so the safest design is still to request only the minimum information needed to start the conversation."
        ],
        bullets: [
          "International number verified.",
          "Draft contains no secrets or unnecessary personal data.",
          "Phone and desktop behavior checked where relevant.",
          "Published button tested after deployment.",
          "Alternative contact method available when appropriate."
        ]
      }
    ],
    faq: [
      { question: "Does a WhatsApp click-to-chat link send the draft automatically?", answer: "No. It opens the conversation with an optional draft; the visitor decides whether to edit or send it." },
      { question: "Why does the text parameter look full of percent signs?", answer: "Reserved characters are URL-encoded so the message can travel safely inside the link without being mistaken for URL syntax." }
    ]
  },
  {
    ...shared,
    title: "How to Make an Invoice Online for Free",
    slug: "how-to-make-an-invoice-online-for-free",
    description: "Prepare a readable invoice with identifiable parties, traceable line items, checked arithmetic, and payment terms the customer can act on.",
    category: "small-business-automation",
    readingTime: "8 min read",
    tags: ["Invoices", "Freelancing", "Small Business"],
    seoTitle: "How to Make an Invoice Online for Free | WorkflowTools.space",
    metaDescription: "Create an invoice online with clear line items, totals, payment details, review checks, and practical record-keeping guidance.",
    rssDescription: "A field-by-field invoice guide focused on clarity, arithmetic checks, payment terms, and record keeping.",
    internalLinks: ["how-to-use-a-password-generator-safely"],
    related: ["how-to-create-a-whatsapp-link-for-business"],
    toolLinks: [{ href: "/tools/invoice-generator", label: "Invoice Generator" }],
    sections: [
      {
        heading: "What the recipient must be able to answer",
        body: [
          "A useful invoice lets the recipient answer four questions without contacting you: who issued it, what the charge covers, how much is due, and how to pay. The generator is only the document layer; it cannot determine the tax, registration, or record-retention rules that apply to your business.",
          "Before entering numbers, collect the agreed scope, customer billing details, currency, due date, and any purchase-order or project reference the customer expects. That avoids editing the document repeatedly after totals have been checked."
        ]
      },
      {
        heading: "Build line items that can be reconciled later",
        body: [
          "Describe each item using language that connects back to an agreement, order, milestone, or time period. 'Website work' is hard to reconcile; 'Landing page implementation — milestone 2' is easier for both the customer and your own records.",
          "Keep quantity and unit price separate when they are meaningful. For hourly work, quantity may be hours and unit price the agreed hourly rate. For a fixed milestone, quantity can be one and the unit price the agreed milestone value."
        ],
        callout: {
          label: "Example line",
          text: "Landing page implementation — milestone 2 | Qty 1 | Unit price 850.00 | Line total 850.00"
        }
      },
      {
        heading: "Recalculate the money independently",
        body: [
          "Do not rely only on the displayed grand total. Recheck a sample line manually and confirm the relationship between subtotal, discount, tax, and final amount. If tax applies, label the rate and basis clearly enough that the recipient can understand how it was derived.",
          "A percentage discount should be calculated from the agreed baseline, not from a total that already includes an unrelated fee or tax unless that is intentionally part of the agreement. Rounding rules also matter when many lines are involved, so compare the generated result with your accounting records before sending."
        ],
        bullets: [
          "Line total = quantity × unit price.",
          "Subtotal = sum of line totals before later adjustments.",
          "Discount and tax should state their basis when ambiguity is possible.",
          "Grand total should use one currency consistently."
        ]
      },
      {
        heading: "Payment terms should remove ambiguity",
        body: [
          "State an exact due date when possible instead of relying on wording the recipient may interpret differently. Include the accepted payment route and the reference the payer should use. Avoid publishing sensitive bank or account details more broadly than necessary.",
          "If a contract already defines late fees, deposits, or milestone terms, the invoice should reflect that agreement rather than introduce new conditions. If you are unsure what wording is legally effective in your jurisdiction, treat the generator as a formatting tool and obtain qualified advice."
        ]
      },
      {
        heading: "A two-pass review before sending",
        body: [
          "The first pass is factual: names, addresses, identifiers, dates, descriptions, quantities, prices, currency, and arithmetic. The second pass is operational: can the customer understand the charge, know when it is due, and know what to do next? These passes catch different errors.",
          "Export or print the final version and inspect that file, not only the editable form. Long descriptions can wrap, totals can shift visually, and a document that looked correct inside the browser may be harder to read after export."
        ],
        bullets: [
          "Invoice number is unique in your records.",
          "Customer name and billing details match the intended recipient.",
          "Every line maps to delivered or agreed work.",
          "Totals were checked outside the visual layout.",
          "Due date, currency, and payment instructions are visible.",
          "A copy is stored with the related project or transaction record."
        ]
      },
      {
        heading: "When a free generator is not enough",
        body: [
          "A browser invoice generator is suitable for preparing a straightforward document. It is not a substitute for bookkeeping, tax reporting, sequential invoice controls, recurring billing, payment reconciliation, audit history, or jurisdiction-specific electronic invoicing requirements.",
          "As invoice volume or compliance needs grow, move the authoritative record into accounting or invoicing software designed for that responsibility. You can still use a lightweight generator for drafts or examples, but the system of record should be the place your business can reliably reconcile."
        ]
      }
    ],
    faq: [
      { question: "Should I reuse an old invoice number for a corrected invoice?", answer: "Usually you need a traceable correction process rather than silently reusing identifiers. The exact requirement depends on your records and local rules." }
    ]
  },
  {
    ...shared,
    title: "How to Use UTM Links to Track Campaigns",
    slug: "how-to-use-utm-links-to-track-campaigns",
    description: "Design a naming convention, build tagged URLs, test them, and preserve a campaign record that stays readable in reports.",
    category: "workflow-automation",
    readingTime: "8 min read",
    tags: ["UTM", "Campaign Tracking", "Marketing Operations"],
    seoTitle: "How to Use UTM Links to Track Campaigns | WorkflowTools.space",
    metaDescription: "Learn UTM source, medium, campaign, content, naming conventions, testing, and privacy-safe campaign link practices.",
    rssDescription: "A naming-first method for creating, testing, and documenting UTM-tagged campaign links.",
    internalLinks: ["how-to-check-meta-title-and-description-length"],
    related: ["robots-txt-vs-sitemap-what-is-the-difference"],
    toolLinks: [{ href: "/tools/utm-builder", label: "UTM Builder" }, { href: "/tools/qr-code-generator", label: "QR Code Generator" }],
    sections: [
      {
        heading: "Decide the reporting question before the URL",
        body: [
          "UTM parameters are labels attached to a destination URL. They are most useful when the labels answer a reporting question consistently, such as which newsletter, paid placement, partner, or creative variation drove a visit. Building links before deciding the naming rules usually creates fragmented reports later.",
          "Write a small naming dictionary first. Decide how you represent channels, campaign names, dates, and variants. Lowercase values and a single separator convention reduce accidental duplicates such as Email, email, and e-mail appearing as separate rows."
        ],
        bullets: [
          "utm_source: the specific origin, publisher, list, platform, or partner.",
          "utm_medium: the broader channel type, such as email or paid_social.",
          "utm_campaign: the initiative or reporting group shared across related links.",
          "utm_content: an optional label for creative, placement, or link variant."
        ]
      },
      {
        heading: "A concrete naming example",
        body: [
          "Suppose a company is announcing a September product update in its customer newsletter. A readable convention might use customer_newsletter as the source, email as the medium, 2026_09_product_update as the campaign, and hero_button as the content label for the primary CTA.",
          "The exact words are less important than consistency. If another teammate later tags the same newsletter as crm_email or newsletter, reporting splits unless the analytics system normalizes those values."
        ],
        codeBlock: "https://example.com/product?utm_source=customer_newsletter&utm_medium=email&utm_campaign=2026_09_product_update&utm_content=hero_button"
      },
      {
        heading: "Keep tracking values out of the destination meaning",
        body: [
          "The landing page should work correctly without the UTM query string. Tracking parameters describe the visit; they should not be the only mechanism that decides what content the visitor is allowed to see or what transaction occurs.",
          "Never place names, email addresses, account numbers, order details, or confidential segmentation labels inside UTM values. URLs are copied into browser history, logs, analytics tools, screenshots, referrer data, and support tickets. Use anonymous campaign labels instead."
        ]
      },
      {
        heading: "Test before distributing a campaign link",
        body: [
          "Open the generated URL from a clean browser context and confirm that the destination loads, the expected parameters are present, redirects do not strip required values, and fragments or existing query parameters still behave correctly. A UTM builder should preserve an existing query string rather than accidentally create a second question mark.",
          "If the link will become a QR code, email button, or ad destination, test that final representation too. Copying through another platform can rewrite URLs or add its own tracking values."
        ],
        bullets: [
          "Destination is the canonical page you intended.",
          "Existing query parameters are preserved.",
          "No sensitive information appears anywhere in the URL.",
          "Source/medium values match the shared naming dictionary.",
          "A test visit appears under the expected campaign labels when your analytics setup supports it."
        ]
      },
      {
        heading: "Maintain a campaign link register",
        body: [
          "For recurring marketing work, save the approved destination, final tagged URL, campaign owner, channel, and naming convention in the campaign brief or tracker. That small record prevents several people from generating slightly different links for the same activity.",
          "When reporting looks fragmented, compare raw parameter values before changing dashboards. The problem is often inconsistent naming rather than missing traffic. Fix the process that generates the labels so the next campaign stays clean."
        ]
      },
      {
        heading: "When not to add UTMs",
        body: [
          "Do not add campaign parameters to every internal navigation link on your own site. Internal UTMs can overwrite or confuse acquisition attribution depending on the analytics implementation. Use them primarily for inbound campaign links where the source needs an explicit label.",
          "Also avoid tagging purely decorative variants that nobody intends to analyze. Every parameter should earn its place by supporting a decision; otherwise it becomes reporting noise."
        ]
      }
    ],
    faq: [
      { question: "Can UTM parameters change the page a visitor sees?", answer: "They are intended as tracking labels. The destination should generally remain usable without them; application behavior based on query parameters is a separate implementation decision." },
      { question: "Are UTM values private?", answer: "No. Treat them as public URL text and never place personal, confidential, or secret information inside them." }
    ]
  },
  {
    ...shared,
    title: "How to Format and Validate JSON Online",
    slug: "how-to-format-and-validate-json-online",
    description: "Diagnose invalid JSON, format it for review, preserve data types, and keep secrets out of pasted payloads.",
    category: "productivity",
    readingTime: "9 min read",
    tags: ["JSON", "Developer Tools", "Validation"],
    seoTitle: "How to Format and Validate JSON Online | WorkflowTools.space",
    metaDescription: "Format and validate JSON, diagnose syntax errors, compare formatted and minified output, and handle pasted payloads safely.",
    rssDescription: "A developer-focused guide to JSON syntax, validation errors, formatting, minification, and safe payload handling.",
    internalLinks: ["how-to-convert-csv-to-json"],
    related: ["how-to-convert-csv-to-json"],
    toolLinks: [{ href: "/tools/json-formatter", label: "JSON Formatter and Validator" }, { href: "/tools/text-diff-checker", label: "Text Diff Checker" }],
    sections: [
      {
        heading: "Start by asking whether the input is actually JSON",
        body: [
          "Many strings that look like JSON are really JavaScript object literals, log output, or fragments copied from a larger document. Strict JSON requires double-quoted property names and string values, has no comments, and does not allow a trailing comma after the final member.",
          "Validation should happen before you try to 'repair' the payload by hand. A parser error tells you that the document cannot be interpreted as JSON; formatting only becomes meaningful after parsing succeeds."
        ],
        codeBlock: "{\n  \"event\": \"invoice.created\",\n  \"invoiceId\": \"inv_00125\",\n  \"total\": 850,\n  \"paid\": false\n}"
      },
      {
        heading: "Read parser errors as location clues",
        body: [
          "An error near a specific character does not always mean that character is the root cause. A missing quote or bracket earlier in the document can make the parser fail later when the structure becomes impossible to continue. Inspect a small region before and after the reported location.",
          "Frequent causes include single quotes, unquoted keys, trailing commas, mismatched braces, literal line breaks inside strings, and comments copied from configuration examples. If the source came from an API client, also check whether you copied surrounding labels or HTTP output with the JSON body."
        ],
        bullets: [
          "Valid string: \"customer\" — invalid JSON string delimiters: 'customer'.",
          "Valid Boolean values are true and false without quotes.",
          "null is a JSON value; undefined is not.",
          "Numbers cannot contain currency symbols or thousands separators."
        ]
      },
      {
        heading: "Formatting changes whitespace, not meaning",
        body: [
          "A formatter parses the input and serializes the same data with indentation so nested objects and arrays are easier to inspect. Minification performs the opposite presentation change by removing unnecessary whitespace. Neither operation should rename keys, coerce strings into numbers, or invent missing values.",
          "This is why validation plus formatting is useful during webhook debugging: you can confirm the payload shape without changing identifiers such as \"00125\" into 125 or converting date-looking strings into a date type."
        ]
      },
      {
        heading: "Use a small debugging routine",
        body: [
          "When a large payload fails, first save the original. Remove unrelated top-level branches until you isolate the failing area, or compare the payload with a known-good sample. If a producer controls the payload, fix the serialization there instead of repeatedly repairing downstream copies.",
          "For automation platforms, verify the exact value passed into the failing step. A UI preview may display an object while the next field expects a JSON string, or the reverse. The format of the data and the type expected by the receiving field are separate questions."
        ],
        callout: {
          label: "Debugging sequence",
          text: "Preserve original → validate → isolate failing region → compare with expected schema → fix the producer or mapping → validate again."
        }
      },
      {
        heading: "Protect payloads before pasting them",
        body: [
          "JSON often carries credentials, personal records, internal URLs, access tokens, and customer data. Before using any browser utility, remove secrets and replace real values with realistic placeholders unless you have verified the processing model and are permitted to use the data there.",
          "The JSON formatter on WorkflowTools.space uses the browser's JSON parsing functions and does not need a server round trip for formatting or validation. That reduces exposure, but it does not make a shared computer, clipboard history, browser extension, or screen recording safe."
        ]
      },
      {
        heading: "What to verify after the JSON is valid",
        body: [
          "Syntactic validity only means the document follows JSON grammar. It does not prove that required fields exist, values are allowed, dates are sensible, or the receiving API accepts the schema. Validate business rules separately.",
          "Before using the final payload, compare key names and nesting with the receiver's expected contract, confirm representative values, and test in a non-production environment when the request can create, update, delete, bill, email, or otherwise affect real data."
        ]
      }
    ],
    faq: [
      { question: "Why can valid JSON still fail an API request?", answer: "JSON syntax and an API schema are different checks. A payload can parse correctly while containing missing fields, wrong value types, or unsupported properties." }
    ]
  },
  {
    ...shared,
    title: "How to Write Better AI Prompts",
    slug: "how-to-write-better-ai-prompts",
    description: "Turn an ambiguous request into instructions that expose assumptions, constrain the output, and make review easier.",
    category: "ai-tools",
    readingTime: "9 min read",
    tags: ["AI Prompts", "AI Tools", "Review"],
    seoTitle: "How to Write Better AI Prompts | WorkflowTools.space",
    metaDescription: "Write clearer AI prompts with task definitions, source context, constraints, output contracts, examples, and a review loop.",
    rssDescription: "A practical prompt-design method focused on task clarity, source grounding, constraints, output contracts, and review.",
    internalLinks: ["how-to-format-and-validate-json-online"],
    related: ["how-to-check-meta-title-and-description-length"],
    toolLinks: [],
    sections: [
      {
        heading: "A prompt is an instruction contract, not a magic phrase",
        body: [
          "Prompt quality improves when the model can tell what job it is doing, which information it may use, what it must not invent, and how the answer will be reviewed. Adding adjectives such as 'expert' or 'professional' cannot replace missing facts or a vague task.",
          "The most useful prompt is often not the longest one. It contains the minimum context that changes the answer and makes important constraints visible instead of burying them in a paragraph of stylistic instructions."
        ]
      },
      {
        heading: "Separate source material from instructions",
        body: [
          "If the model must transform an email, policy, dataset, or notes, label that source clearly. Then state what to do with it. This reduces the chance that text inside the source is mistaken for a new instruction and makes the prompt easier for a human to audit.",
          "Do not paste confidential documents or personal data merely because more context might help. Provide only the fields needed for the task, anonymize examples, and follow the data controls required by your organization and the AI service you choose."
        ],
        codeBlock: "TASK\nSummarize the customer note into three factual bullets.\n\nSOURCE\n<customer_note>...sanitized text...</customer_note>\n\nCONSTRAINTS\n- Do not infer missing dates.\n- Keep product names unchanged.\n- Mark uncertainty explicitly."
      },
      {
        heading: "Define what a usable answer looks like",
        body: [
          "Output format is part of the task. If another person will scan the answer, ask for concise bullets. If software will consume it, define fields and types. If you are comparing options, specify the evaluation criteria rather than asking for the 'best' choice with no definition of best.",
          "For structured output, give an example schema but avoid pretending the format guarantees factual correctness. A perfectly valid JSON response can still contain an unsupported claim."
        ],
        bullets: [
          "Audience: who will use the answer.",
          "Task: the exact transformation or decision support required.",
          "Source: the facts the model may rely on.",
          "Constraints: boundaries that materially change the output.",
          "Output contract: sections, fields, length, or ordering.",
          "Review rule: what a human must verify before use."
        ]
      },
      {
        heading: "Improve prompts by diagnosing failures",
        body: [
          "When the response is weak, identify the specific failure. If facts were invented, constrain the source and request explicit unknowns. If the answer is too broad, narrow the audience and decision. If formatting drifts, provide a small valid example and state which fields are mandatory.",
          "Avoid feedback such as 'make it better' because it does not say what changed. A revision such as 'keep all three dates, remove promotional language, and return one sentence per action' gives the model observable requirements."
        ],
        callout: {
          label: "Useful review question",
          text: "Could a second person verify each important statement from the source and understand why the output is shaped this way?"
        }
      },
      {
        heading: "Know when prompting cannot solve the problem",
        body: [
          "A prompt cannot make a model know information it was never given, guarantee current facts, remove model bias, or turn an unsuitable system into a reliable high-stakes decision maker. More detailed instructions may improve consistency without eliminating these limits.",
          "For legal, medical, financial, security, employment, or other consequential uses, design an independent verification process and use qualified human judgment where appropriate. The prompt should make those boundaries clearer, not hide them."
        ]
      },
      {
        heading: "A reusable template that stays honest",
        body: [
          "Save the stable parts of a successful prompt—task shape, output fields, and review criteria—as a template. Keep changing facts in named placeholders so an old customer name, date, policy, or offer is less likely to survive into the next use.",
          "The AI Prompt Generator on this site assembles a structured draft locally; it does not call an AI model itself. After generating the draft, remove unnecessary instructions, insert only the context the task needs, and review the prompt before sending it to any external service."
        ]
      }
    ],
    faq: [
      { question: "Does telling an AI to act as an expert make its claims reliable?", answer: "No. Role wording can influence style or perspective, but important claims still need evidence and verification." },
      { question: "When should I use an example output in a prompt?", answer: "Use one when format or level of detail matters. Make it representative without embedding stale facts that the model might copy into later answers." }
    ]
  },
  {
    ...shared,
    title: "Robots.txt vs Sitemap: What Is the Difference?",
    slug: "robots-txt-vs-sitemap-what-is-the-difference",
    description: "Compare crawl instructions and URL discovery signals without confusing either file with access control or an indexing guarantee.",
    category: "workflow-automation",
    readingTime: "8 min read",
    tags: ["Robots.txt", "XML Sitemap", "Technical SEO"],
    seoTitle: "Robots.txt vs Sitemap: What Is the Difference? | WorkflowTools.space",
    metaDescription: "Understand the distinct jobs of robots.txt and XML sitemaps, see small-site examples, and diagnose conflicting crawl and index signals.",
    rssDescription: "A side-by-side explanation of robots.txt crawl rules and XML sitemap discovery signals with troubleshooting guidance.",
    internalLinks: ["how-to-check-meta-title-and-description-length"],
    related: ["how-to-generate-seo-friendly-slugs"],
    toolLinks: [{ href: "/tools/robots-txt-generator", label: "Robots.txt Generator" }, { href: "/tools/xml-sitemap-generator", label: "XML Sitemap Generator" }],
    sections: [
      {
        heading: "They answer different questions",
        body: [
          "Robots.txt answers a crawl-access question for compliant crawlers: which paths may this crawler request? An XML sitemap answers a discovery question: which canonical public URLs does the site owner want search systems to know about?",
          "Neither file is an indexing command. A crawlable URL can remain unindexed, a sitemap URL can be ignored, and a URL blocked from crawling can still be known from external links."
        ],
        bullets: [
          "robots.txt: crawl instructions published at the root of a host.",
          "XML sitemap: structured list of preferred public URLs.",
          "meta robots/noindex: page-level indexing directive when the crawler can fetch the page.",
          "authentication: actual access control for private content."
        ]
      },
      {
        heading: "A small robots.txt example",
        body: [
          "A conservative file can allow normal crawling and disallow a path that has no useful public search value, such as an internal search results area. Rules are path based, so review them carefully before deployment; one broad slash can affect far more URLs than intended.",
          "Do not use robots.txt to hide confidential directories. The file is public and its paths can reveal names you would rather not advertise. Sensitive content needs proper access controls."
        ],
        codeBlock: "User-agent: *\nDisallow: /search/\n\nSitemap: https://example.com/sitemap.xml"
      },
      {
        heading: "What belongs in a sitemap",
        body: [
          "A sitemap should reflect the URLs you actually want treated as canonical public pages. For a small site that may be the home page, useful service or tool pages, substantive articles, and necessary public information pages.",
          "Exclude redirects, 404s, duplicate parameter variants, pages intentionally marked noindex, and private or low-value utility states. A sitemap is more useful when it is an accurate inventory than when it is a dump of every route the application can render."
        ]
      },
      {
        heading: "Three signal conflicts worth diagnosing",
        body: [
          "First, a sitemap lists a URL that is noindex. The discovery file says the URL is important while the page says not to index it. Remove the URL from the sitemap while the noindex directive remains.",
          "Second, robots.txt blocks a page that carries noindex. If the crawler cannot fetch the page, it may not see the noindex directive. Third, the sitemap lists one URL while the page canonical points to another. Decide which URL is actually preferred and align the signals."
        ],
        callout: {
          label: "Diagnostic order",
          text: "HTTP status → robots.txt access → page robots directive → canonical → sitemap membership → internal links."
        }
      },
      {
        heading: "A deployment routine for a small website",
        body: [
          "Generate the final production URLs, not localhost or staging addresses. Check that important pages return a successful status and self-canonicalize, then build the sitemap from only the indexable set. Review robots.txt separately so crawl restrictions do not accidentally prevent those pages from being fetched.",
          "After a migration or large content cleanup, compare the live files with the generated application output. Build-time assumptions can differ from what a proxy, hosting platform, or redirect rule finally serves."
        ]
      },
      {
        heading: "When you may not need a complex setup",
        body: [
          "A small, well-linked website usually does not need a complicated robots.txt file. Complexity creates room for broad accidental blocks. Start from a permissive file unless you have a concrete crawl-management reason to add rules.",
          "Likewise, keep sitemap metadata modest. Accurate URLs matter more than decorative change frequencies or priorities. The goal is consistent technical signals, not trying to force a search engine to crawl or rank a page."
        ]
      }
    ],
    faq: [
      { question: "Should a noindex page appear in an XML sitemap?", answer: "Normally no. A sitemap is best kept to canonical URLs you want indexed, while a noindex page explicitly says the opposite." }
    ]
  },
  {
    ...shared,
    title: "How to Generate SEO-Friendly Slugs",
    slug: "how-to-generate-seo-friendly-slugs",
    description: "Create stable, readable URL paths from titles without stuffing keywords or changing published URLs casually.",
    category: "workflow-automation",
    readingTime: "7 min read",
    tags: ["URL Slugs", "Technical SEO", "Publishing"],
    seoTitle: "How to Generate SEO-Friendly Slugs | WorkflowTools.space",
    metaDescription: "Create readable URL slugs, handle punctuation and dates, avoid collisions, and plan redirects before changing published paths.",
    rssDescription: "A practical slug-design guide focused on readability, stability, collisions, and safe URL changes.",
    internalLinks: ["robots-txt-vs-sitemap-what-is-the-difference"],
    related: ["how-to-check-meta-title-and-description-length"],
    toolLinks: [{ href: "/tools/meta-tag-preview", label: "Meta Tag Preview" }],
    sections: [
      {
        heading: "A slug is part of the page address, not a second headline",
        body: [
          "The slug is the path segment that identifies a page inside a URL. Its job is to remain readable and stable. It does not need every adjective from the title, and adding repeated keywords does not make a weak page useful.",
          "For a new article titled 'How to Format and Validate JSON Online', a clear path can be /how-to-format-and-validate-json-online. If the site architecture already places articles under /blog/, the complete route becomes /blog/how-to-format-and-validate-json-online."
        ]
      },
      {
        heading: "Normalize characters predictably",
        body: [
          "A common convention is lowercase words separated by hyphens. Remove decorative punctuation and collapse repeated separators. For accented or non-Latin text, decide whether your publishing system preserves Unicode paths or transliterates them; the important part is consistency across the site.",
          "Numbers can stay when they identify something meaningful such as a year, model, standard, or version. Avoid dates in evergreen slugs unless the date is genuinely part of the page identity, because the URL then looks stale when the content is updated."
        ],
        bullets: [
          "Readable: /csv-to-json-converter",
          "Readable when version matters: /api-v2-migration-guide",
          "Usually unnecessary: /best-amazing-free-seo-url-slug-generator-tool-online"
        ]
      },
      {
        heading: "Check collisions before publication",
        body: [
          "Two different pages should not resolve to the same slug. This can happen when titles normalize to identical words or when a CMS quietly appends a number. Search the existing routes and decide the page's role before publishing.",
          "If two pages would naturally use nearly identical slugs because they answer the same intent, that is also a content-design warning. Consider whether one stronger page is better than two overlapping pages."
        ]
      },
      {
        heading: "Treat an existing slug as a durable identifier",
        body: [
          "Changing a published URL can break bookmarks, inbound links, analytics continuity, cached references, and internal links. A cosmetic improvement rarely justifies that cost. If the old path is genuinely wrong or the information architecture changes, plan a permanent redirect from the old URL to the closest equivalent destination.",
          "Update canonical tags, internal links, sitemap entries, navigation, structured data, and any hard-coded references at the same time. Leaving a redirect in the sitemap or continuing to link internally through the old path creates unnecessary hops."
        ],
        callout: {
          label: "Before changing a URL",
          text: "Map old → new, add permanent redirect, update internal links and canonical, remove old URL from sitemap, then test both routes."
        }
      },
      {
        heading: "When a shorter slug is better",
        body: [
          "Shortening is useful when filler words add no meaning, especially for product or utility pages. The goal is not an arbitrary character count; it is a path a person can read, type, and understand without losing the topic.",
          "Keep terms that distinguish the page from siblings. /formatter is too vague on a site with many data utilities, while /json-formatter identifies the tool immediately. Context from parent directories can also carry meaning, so evaluate the whole URL rather than the slug in isolation."
        ]
      },
      {
        heading: "Use generators as normalization helpers",
        body: [
          "A slug generator can reliably lowercase text, replace spaces, and remove punctuation. It cannot know your final information architecture, whether another URL already owns the topic, or whether changing an old route is worth the migration cost.",
          "Generate the candidate before publication, then read it in the complete production URL and compare it with nearby routes. That final human check is where naming becomes architecture rather than text cleanup."
        ]
      }
    ],
    faq: []
  },
  {
    ...shared,
    title: "How to Check Meta Title and Description Length",
    slug: "how-to-check-meta-title-and-description-length",
    description: "Review page titles and descriptions for meaning, truncation risk, duplication, and alignment with the visible page instead of chasing a fixed character count.",
    category: "workflow-automation",
    readingTime: "8 min read",
    tags: ["Metadata", "Search Snippets", "On-Page SEO"],
    seoTitle: "How to Check Meta Title and Description Length | WorkflowTools.space",
    metaDescription: "Review title tags and meta descriptions for clarity, likely truncation, uniqueness, and alignment with page content using practical checks.",
    rssDescription: "A metadata review guide that prioritizes meaning and page alignment over arbitrary character limits.",
    internalLinks: ["robots-txt-vs-sitemap-what-is-the-difference", "how-to-generate-seo-friendly-slugs"],
    related: ["how-to-generate-seo-friendly-slugs"],
    toolLinks: [{ href: "/tools/meta-tag-preview", label: "Meta Tag Preview" }],
    sections: [
      {
        heading: "Length is a preview constraint, not the goal",
        body: [
          "A title tag and meta description help describe a page, but search interfaces do not promise a fixed character allowance. Display space varies by device, query, language, and the text a search system chooses to show. This makes exact character targets a weak definition of quality.",
          "Start with meaning: can the title identify this page without relying on the site name, and can the description explain what a visitor will actually find? Then use a preview to spot wording that is likely to be cut before the important information appears."
        ]
      },
      {
        heading: "Audit the title as a standalone label",
        body: [
          "Place the distinguishing topic early enough that it remains visible in a narrow context. Avoid repeating the same brand or phrase twice through both page metadata and a global title template. Also compare sibling pages so generic labels such as 'Free Online Tool' do not create a set of nearly identical search results.",
          "The visible H1 does not have to be character-for-character identical to the title tag, but they should describe the same page. A title that promises a comparison while the page contains only a calculator is a quality problem, not a length problem."
        ],
        bullets: [
          "Specific enough to identify the page.",
          "No duplicated site name from a global template.",
          "No unsupported 'best', 'official', or guarantee language.",
          "Distinct from nearby pages with different purposes."
        ]
      },
      {
        heading: "Write the description as a factual invitation",
        body: [
          "A good description summarizes the page's useful content in natural language. Include the action or decision a visitor can complete, but do not claim rankings, savings, accuracy, or results the page cannot prove.",
          "Descriptions should be page-specific. Reusing the same sentence with only one noun changed may technically be unique while still looking mass-produced. The easiest way to avoid that pattern is to write the description after reading the finished page."
        ]
      },
      {
        heading: "Preview both narrow and wide contexts",
        body: [
          "Use a preview to compare how the title, URL, and description work together. If the main differentiator appears only at the end, rewrite the sentence so the meaning survives earlier truncation. Do not contort grammar just to fit a visual meter.",
          "Remember that a preview is illustrative. A search engine may choose a different passage from the page when it better matches the query, so the underlying content still has to answer the visitor's need."
        ],
        callout: {
          label: "Review order",
          text: "Accuracy → uniqueness → important meaning early → readable preview → consistency with the visible page."
        }
      },
      {
        heading: "Detect duplication across a site",
        body: [
          "For a small site, export or inspect the title and description of every indexable URL and look for exact duplicates, repeated opening phrases, and pages that differ only by a tool name. Template-level duplication is easier to see in a list than by opening pages one at a time.",
          "Also check canonicals and robots directives during the same audit. Spending time perfecting metadata for a URL that is noindex, redirected, or canonicalized elsewhere is usually a sign that the publishing inventory is not aligned."
        ]
      },
      {
        heading: "What a preview tool cannot tell you",
        body: [
          "A metadata preview cannot predict ranking, click-through rate, query-specific rewrites, or exactly where truncation occurs. It also cannot decide whether the page itself deserves indexing.",
          "Use it as an editorial inspection tool: enter truthful public-facing copy, compare narrow and wide views, then return to the actual page and confirm the promised information is easy to find."
        ]
      }
    ],
    faq: [
      { question: "Is there one exact character limit that guarantees a title will display fully?", answer: "No. Display width and query context vary, so use character counts as a rough editing aid rather than a guarantee." }
    ]
  },
  {
    ...shared,
    title: "How to Convert CSV to JSON",
    slug: "how-to-convert-csv-to-json",
    description: "Convert tabular rows into JSON without breaking quoted commas, headers, leading zeros, or inconsistent records.",
    category: "productivity",
    readingTime: "9 min read",
    tags: ["CSV", "JSON", "Data Conversion"],
    seoTitle: "How to Convert CSV to JSON | WorkflowTools.space",
    metaDescription: "Map CSV rows to JSON objects, handle headers and quoted fields, preserve string values, and validate the converted records.",
    rssDescription: "A data-conversion guide focused on CSV parsing, header mapping, quoted fields, string preservation, and validation.",
    internalLinks: ["how-to-format-and-validate-json-online"],
    related: ["how-to-format-and-validate-json-online"],
    toolLinks: [{ href: "/tools/csv-to-json-converter", label: "CSV to JSON Converter" }, { href: "/tools/json-formatter", label: "JSON Formatter" }],
    sections: [
      {
        heading: "Decide whether the first row is data or a schema",
        body: [
          "CSV has no universal rule that the first row must contain headers. If the first row names fields such as id, customer, and status, it can become the property names of JSON objects. If the first row is an actual record, treating it as headers silently loses that record.",
          "Inspect the source before converting and check whether column names are unique. Duplicate headers are especially dangerous because an object cannot represent two different columns cleanly under the same property name without an explicit mapping decision."
        ]
      },
      {
        heading: "Quoted fields are the first parsing trap",
        body: [
          "A CSV parser cannot safely split every line on commas. A field may contain a comma when it is enclosed in quotes, and a quoted field can contain escaped quote characters. Some files also contain line breaks inside quoted fields.",
          "For example, a notes value of \"Needs review, call Friday\" is one field even though it contains a comma. If you split it naively, every column after that point shifts and the row appears to have the wrong number of fields."
        ],
        codeBlock: "id,name,notes\n00125,Amina,\"Needs review, call Friday\"\n00126,Youssef,\"Quoted value: \"\"priority\"\"\""
      },
      {
        heading: "Preserve ambiguous values as strings first",
        body: [
          "The converter on this site preserves CSV cells as strings. That is deliberate: values such as 00125, 2026-08-10, +212600000000, false, and 1E10 can look like numbers, dates, Booleans, or scientific notation while actually being identifiers or literal text.",
          "Type conversion should happen later from an explicit schema. If an API expects hours to be numeric and active to be Boolean, write those two rules intentionally instead of guessing types from every cell in the file."
        ],
        callout: {
          label: "Safe sequence",
          text: "Parse structure → preserve text → validate row shape → map named fields → convert types from an explicit schema."
        }
      },
      {
        heading: "Reject inconsistent rows instead of hiding them",
        body: [
          "If the header has five columns and a later row produces four or six, stop and inspect the source. Automatically padding or truncating can create plausible-looking JSON attached to the wrong keys.",
          "Count records before and after conversion and inspect examples from the beginning, middle, and end of the dataset. Pay extra attention to rows containing quotes, commas, blank values, non-English text, and leading zeros because they expose parser assumptions quickly."
        ],
        bullets: [
          "Header count matches every data row.",
          "Quoted commas remain inside one field.",
          "Leading zeros are preserved where they are meaningful.",
          "Blank value and missing column are not confused.",
          "Record count matches the intended source rows."
        ]
      },
      {
        heading: "Review the JSON shape before integration",
        body: [
          "Object output is convenient when downstream steps refer to named fields. Array output can be more faithful when no trustworthy headers exist. Choose based on the receiving system, not simply on which result looks easier to read.",
          "After conversion, format the JSON and compare field names with the API, script, or automation mapping that will receive it. Test with a small non-production batch before a full import, especially when the destination can overwrite existing records."
        ]
      },
      {
        heading: "Use anonymized samples for browser conversion",
        body: [
          "Production CSV exports often contain customer names, email addresses, transaction data, or internal identifiers. Remove or replace sensitive values before using a general-purpose utility unless its processing model and your data policy allow the real dataset.",
          "The WorkflowTools converter parses the data in the browser. That avoids sending the CSV to an application API, but local processing does not protect against a compromised device, unsafe browser extension, shared clipboard, or accidental screen sharing."
        ]
      }
    ],
    faq: [
      { question: "Why should a CSV-to-JSON converter keep numeric-looking IDs as strings?", answer: "Because identifiers such as 00125 can lose meaning if they are automatically converted to numbers and the leading zeros disappear." }
    ]
  },
  {
    ...shared,
    title: "How to Use a Password Generator Safely",
    slug: "how-to-use-a-password-generator-safely",
    description: "Generate a unique password with browser cryptography, store it immediately, and avoid reuse, clipboard, and phishing mistakes.",
    category: "productivity",
    readingTime: "8 min read",
    tags: ["Password Generator", "Account Security", "Privacy"],
    seoTitle: "How to Use a Password Generator Safely | WorkflowTools.space",
    metaDescription: "Generate strong unique passwords, choose compatible options, store them safely, reduce clipboard exposure, and protect accounts beyond the password.",
    rssDescription: "A practical password-generation workflow covering randomness, uniqueness, storage, clipboard handling, MFA, and phishing.",
    internalLinks: ["how-to-format-and-validate-json-online"],
    related: ["how-to-convert-csv-to-json"],
    toolLinks: [{ href: "/tools/password-generator", label: "Password Generator" }],
    sections: [
      {
        heading: "The main objective is uniqueness",
        body: [
          "A generated password is valuable because it can be long, unpredictable, and different for every account. Reusing one excellent password across several services defeats much of that benefit: exposure at one service can threaten the others.",
          "Plan storage before generation. If you create a random value and then have nowhere safe to keep it, convenience pressure leads to screenshots, notes files, chat messages, or reuse. Open your password manager first so the generated value can move directly into the correct account record."
        ]
      },
      {
        heading: "How this site's generator creates values",
        body: [
          "The WorkflowTools Password Generator runs in the browser and uses the Web Crypto API for random values. It lets you choose length and character groups, then builds the password locally rather than requesting one from an application server.",
          "That implementation detail is useful, but it does not make every device safe. A shared computer, malicious extension, keylogger, screen recorder, or synchronized clipboard can still expose a password after generation. Use a trusted, updated device."
        ],
        callout: {
          label: "Important boundary",
          text: "Local generation protects the generation step from a server round trip; it does not protect a compromised endpoint or unsafe storage afterward."
        }
      },
      {
        heading: "Choose compatibility without creating a pattern",
        body: [
          "Use a long random value that the target service accepts. If a site rejects particular symbols or imposes a maximum length, generate a new compatible password for that account rather than editing one master pattern and reusing variations elsewhere.",
          "Character-composition rules differ between services. The generator can satisfy uppercase, lowercase, number, and symbol requirements, but the fundamental design remains length plus randomness plus uniqueness."
        ],
        bullets: [
          "Prefer the longest value the service accepts comfortably.",
          "Do not turn a random password into a memorable pattern by hand.",
          "Generate a fresh value when requirements change instead of reusing another account's password."
        ]
      },
      {
        heading: "Move the password into storage immediately",
        body: [
          "Save the password under the exact website or application identity and verify the username or account label. If you use copy and paste, be aware that clipboard history, cloud clipboard synchronization, and remote-support software can retain copied text beyond the moment you intended.",
          "After saving, sign out and confirm that the password manager can retrieve or autofill the credential. This check is safer than discovering later that the account record contains a typo or was saved under the wrong domain."
        ]
      },
      {
        heading: "Protect the recovery path too",
        body: [
          "A strong password cannot compensate for a weak recovery email, an old phone number, predictable security questions, or unprotected recovery codes. Review the account's recovery options and enable an appropriate multi-factor method where available.",
          "Store recovery codes with the same care as credentials. They can bypass the normal password flow, so leaving them in an email draft or screenshot may undermine the account you just strengthened."
        ]
      },
      {
        heading: "Recognize failures a generator cannot prevent",
        body: [
          "Password generators do not stop phishing. Check the domain before entering or autofilling credentials and treat unexpected login prompts or approval requests cautiously. They also do not protect a password after a service itself is compromised.",
          "Change a password promptly when you know or reasonably suspect it has been exposed. Avoid arbitrary frequent rotation that encourages predictable patterns unless an account policy requires it; the priority is a unique strong credential and a sound response to real exposure."
        ],
        bullets: [
          "Never send account passwords through ordinary chat or email.",
          "Avoid screenshots and plaintext spreadsheets of credentials.",
          "Use a unique generated value for every account.",
          "Verify the domain before entering the credential.",
          "Review recovery methods and MFA after account setup."
        ]
      }
    ],
    faq: [
      { question: "Is local password generation enough to make a shared computer safe?", answer: "No. Local generation removes a server request from the generation step, but a shared or compromised device can still expose the result." },
      { question: "Should I memorize every generated password?", answer: "No. A reputable password manager is designed to store unique account credentials so each password can remain random." }
    ]
  }
];
