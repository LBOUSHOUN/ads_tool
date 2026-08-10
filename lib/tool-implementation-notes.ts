export const toolImplementationNotes: Record<string, { heading: string; notes: string[] }> = {
  "whatsapp-link-generator": {
    heading: "What the generator actually does",
    notes: [
      "Removes non-digit formatting from the entered number and requires a final length between 8 and 15 digits before producing a link.",
      "Builds a wa.me URL in the browser and URL-encodes the optional draft message with encodeURIComponent.",
      "The Test link opens the generated destination in a new tab; the tool itself does not send a WhatsApp message or verify that the account exists."
    ]
  },
  "invoice-generator": {
    heading: "How totals and output are produced",
    notes: [
      "Line totals use non-negative quantity × price values. The entered discount is capped at the subtotal, then tax is calculated on the post-discount amount.",
      "The preview supports USD, EUR, GBP, and MAD formatting and includes a free-text payment note for instructions that belong on the draft.",
      "Printing uses the browser print dialog. The tool does not create an accounting record, issue an invoice number centrally, or submit tax information."
    ]
  },
  "utm-builder": {
    heading: "How the campaign URL is assembled",
    notes: [
      "The destination must parse as an HTTP or HTTPS URL and source, medium, and campaign are required before an output is produced.",
      "The browser URL API preserves existing query parameters while setting the UTM fields, so the generator does not create a second question mark by string concatenation.",
      "Optional term and content values are added only when they are non-empty; existing UTM keys with the same name are replaced by the values currently entered."
    ]
  },
  "json-formatter": {
    heading: "What validation means in this tool",
    notes: [
      "Validation uses JavaScript JSON.parse, so comments, trailing commas, single-quoted strings, undefined, and other non-JSON syntax are rejected.",
      "Formatting serializes parsed data with two-space indentation; minifying serializes the same parsed value without optional whitespace.",
      "Editing the input clears the previous output so an older successful result is not presented as though it belongs to the new text."
    ]
  },
  "automation-roi-calculator": {
    heading: "Model assumptions used by the calculator",
    notes: [
      "Monthly released hours are weekly hours per person × people affected × 4.33 weeks.",
      "First-year cost combines twelve months of recurring software cost with the one-time setup amount; first-year ROI compares estimated time value with that cost base.",
      "Setup-cost payback is only shown when monthly time value exceeds recurring software cost. The model does not treat released time as guaranteed cash savings."
    ]
  },
  "robots-txt-generator": {
    heading: "Rules the generator can create",
    notes: [
      "Allow all produces Allow: /, block all produces Disallow: /, and custom mode creates one Disallow rule for each non-empty path.",
      "Custom paths are normalized to begin with a slash, while an optional full sitemap URL is appended as a separate Sitemap directive.",
      "The website URL is used to show the intended host context and the page warns when a supplied sitemap uses a different host."
    ]
  },
  "xml-sitemap-generator": {
    heading: "How URL lines become XML",
    notes: [
      "Only full HTTP or HTTPS URL lines are included; invalid lines are reported and skipped instead of being silently emitted.",
      "Duplicate valid URLs are removed before generation, and XML-sensitive characters in locations are escaped.",
      "The optional last-modified value is today's browser date. Change frequency and priority are explicit user-selected fields rather than inferred properties."
    ]
  },
  "qr-code-generator": {
    heading: "How the PNG is generated",
    notes: [
      "The entered text is encoded in the browser with the qrcode package and rendered to a 320-pixel data URL with a quiet margin.",
      "The Download action saves the generated data URL as a PNG; no upload endpoint is used to create the image.",
      "The code contains exactly the supplied text or URL, so a scanner can recover that content. It should not be used to hide secrets."
    ]
  },
  "password-generator": {
    heading: "Randomness and character selection",
    notes: [
      "Random values come from crypto.getRandomValues. Character selection uses rejection sampling rather than a simple modulo operation that can bias some pool positions.",
      "At least one character from every selected character group is added before the remaining positions are filled and the result is securely shuffled.",
      "The length range is 8–64 characters. The displayed bit estimate describes the configured random search space; it is not a guarantee against phishing, malware, or credential theft."
    ]
  },
  "meta-tag-preview": {
    heading: "What the preview is calculating",
    notes: [
      "The preview shows the entered URL, title, and description together and reports raw character counts for editorial review.",
      "The current guidance flags titles below 30 or above 60 characters and descriptions below 70 or above 160 as editing prompts, not guaranteed display limits.",
      "Generated basic tags escape HTML-sensitive characters before they are copied, reducing the chance that quotes or angle brackets break the snippet."
    ]
  },
  "csv-to-json-converter": {
    heading: "CSV behavior worth knowing",
    notes: [
      "The parser supports commas inside quoted fields, doubled quote escapes, and line breaks while a quoted field is open.",
      "Rows with inconsistent column counts are rejected. When headers are enabled, duplicate header names are also rejected instead of silently overwriting a JSON property.",
      "Cell values remain strings. Type conversion is intentionally left to a later schema-aware step so identifiers and leading zeros are not changed automatically."
    ]
  },
  "text-diff-checker": {
    heading: "How the comparison works",
    notes: [
      "The tool compares complete lines with a longest-common-subsequence approach and marks each line as added, removed, or unchanged.",
      "Reordered lines can appear as a removal plus an addition because the comparison is sequence-based rather than semantic or word-level.",
      "Each side is capped at 1,000 lines to reduce the chance that the quadratic comparison table freezes a browser tab on very large documents."
    ]
  }
};
