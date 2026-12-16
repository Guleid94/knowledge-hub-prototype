const hierarchy = {
  id: "root",
  name: "Knowledge Hub",
  level: "Hub",
  tagline: "Start here",
  count: 68,
  children: [
    {
      id: "assistance-center",
      name: "Assistance Center",
      orbitLabel: "Assistance",
      level: "Sector",
      count: 10,
      children: [
        { id: "care-coordination", name: "Care coordination", level: "Category", count: 3, children: [] },
        {
          id: "medical-evacuation",
          name: "Medical evacuation",
          level: "Category",
          count: 4,
          children: [
            {
              id: "arrangements",
              name: "Arrangements",
              level: "Topic",
              count: 3,
              children: [
                { id: "security", name: "Security", level: "Subtopic", count: 1, children: [] },
                { id: "transport", name: "Transport", level: "Subtopic", count: 1, children: [] },
              ],
            },
            { id: "clearance", name: "Clearance", level: "Topic", count: 1, children: [] },
          ],
        },
        { id: "member-wellbeing", name: "Member wellbeing", level: "Category", count: 3, children: [] },
      ],
    },
    {
      id: "internal-team",
      name: "Internal Team",
      orbitLabel: "Team",
      level: "Sector",
      count: 8,
      children: [
        {
          id: "operations",
          name: "Operations",
          level: "Category",
          count: 4,
          children: [{ id: "regional-contacts", name: "Regional contacts", level: "Topic", count: 3, children: [] }],
        },
        { id: "escalation", name: "Escalation", level: "Category", count: 2, children: [] },
        { id: "training", name: "Training", level: "Category", count: 2, children: [] },
      ],
    },
    {
      id: "client-company",
      name: "Client & Company",
      orbitLabel: "Client",
      level: "Sector",
      count: 10,
      children: [
        { id: "account", name: "Account", level: "Category", count: 4, children: [{ id: "roles", name: "Roles & contacts", level: "Topic", count: 2, children: [] }] },
        { id: "policy", name: "Policy", level: "Category", count: 3, children: [] },
        { id: "reporting", name: "Reporting", level: "Category", count: 3, children: [] },
      ],
    },
    {
      id: "insurance",
      name: "Insurance",
      level: "Sector",
      count: 18,
      children: [
        {
          id: "cigna",
          name: "Cigna",
          level: "Category",
          count: 7,
          children: [
            {
              id: "refund",
              name: "Refund",
              level: "Topic",
              count: 4,
              children: [
                {
                  id: "uae-reimbursement",
                  name: "UAE reimbursement",
                  level: "Subtopic",
                  count: 2,
                  children: [{ id: "missing-documents", name: "Missing documents", level: "Extra Keyword", count: 1, children: [] }],
                },
                { id: "refund-follow-up", name: "Refund follow-up", level: "Subtopic", count: 1, children: [] },
                { id: "submission-channel", name: "Submission channel", level: "Subtopic", count: 1, children: [] },
              ],
            },
            { id: "eligibility", name: "Eligibility", level: "Topic", count: 2, children: [] },
            { id: "contacts", name: "Contacts", level: "Topic", count: 1, children: [] },
          ],
        },
        { id: "allianz", name: "Allianz", level: "Category", count: 2, children: [] },
        { id: "bupa", name: "Bupa", level: "Category", count: 2, children: [] },
        { id: "coverage", name: "Coverage", level: "Category", count: 3, children: [] },
        { id: "claims", name: "Claims", level: "Category", count: 3, children: [] },
      ],
    },
    {
      id: "healthcare-provider",
      name: "Healthcare Provider",
      orbitLabel: "Healthcare",
      level: "Sector",
      count: 11,
      children: [
        {
          id: "hospitals",
          name: "Hospitals",
          level: "Category",
          count: 4,
          children: [{ id: "emergency", name: "Emergency & urgent care", level: "Topic", count: 2, children: [] }],
        },
        { id: "clinics", name: "Clinics", level: "Category", count: 3, children: [] },
        { id: "diagnostics", name: "Diagnostics", level: "Category", count: 4, children: [] },
      ],
    },
    {
      id: "aviation-provider",
      name: "Aviation Provider",
      orbitLabel: "Aviation",
      level: "Sector",
      count: 7,
      children: [
        {
          id: "medical-repatriation",
          name: "Medical repatriation",
          level: "Category",
          count: 4,
          children: [{ id: "air-ambulance", name: "Air ambulance", level: "Topic", count: 2, children: [] }],
        },
        { id: "coordination", name: "Coordination", level: "Category", count: 3, children: [] },
      ],
    },
    {
      id: "ground-transport",
      name: "Ground Transport",
      orbitLabel: "Transport",
      level: "Sector",
      count: 7,
      children: [
        { id: "non-emergency", name: "Non-emergency transport", level: "Category", count: 3, children: [] },
        { id: "private-ambulance", name: "Private ambulance", level: "Category", count: 4, children: [] },
      ],
    },
  ],
};

const cards = [
  {
    ref: "KH-0184",
    title: "Cigna UAE reimbursement process",
    path: "Insurance / Cigna / Refund / UAE reimbursement",
    keywords: ["Cigna", "Refund", "Reimbursement", "UAE"],
    summary: "Use this procedure when a Cigna member paid a provider directly and requests reimbursement.",
    version: 3,
    updatedLabel: "Updated 31 Aug 2026, 09:40 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Reimbursement requirements",
        columns: ["Requirement", "When needed", "Source", "Notes"],
        rows: [
          ["Approved blank claim form", "Every request", "Main attachment", "Use the current version"],
          ["Provider invoice", "Every request", "Operational system", "Do not upload case data here"],
          ["Payment evidence", "When requested", "Member", "Handle only in approved systems"],
          ["Submission channel", "Every request", "Related card", "Confirm current channel"],
          ["Confirmation letter", "After approval", "Operational system", "Generated automatically"],
          ["Copy of policy page", "First claim only", "Insurer", "Verify coverage period"],
        ],
      },
      flow: {
        title: "Reimbursement assessment",
        path: [
          { id: "received", title: "Request received", detail: "Start when a reimbursement request is received through the approved operational channel." },
          { id: "complete", title: "Documents complete?", detail: "Check the approved checklist. Do not place patient or case details in Knowledge Hub.", decision: true },
        ],
        branches: {
          complete: [
            { id: "continue", label: "Yes", title: "Continue assessment", detail: "Continue the normal reimbursement assessment in the approved operational system." },
            { id: "missing", label: "No", title: "Explain missing items", detail: "Explain the missing document using the approved checklist attached to this card." },
          ],
        },
      },
      attachments: [
        { type: "PDF", name: "Cigna_Reimbursement_Checklist.pdf", role: "Main", size: "620 KB", uploader: "Demo Manager", date: "31 Aug 2026, 09:22 GST", action: "Preview" },
        { type: "XLS", name: "Reimbursement_Requirements.xlsx", role: "Supporting · Table source", size: "84 KB", uploader: "Demo Manager", date: "31 Aug 2026, 09:24 GST", action: "Open" },
        { type: "DOC", name: "Approved_Blank_Form.docx", role: "Supporting", size: "112 KB", uploader: "Demo Manager", date: "31 Aug 2026, 09:25 GST", action: "Download" },
      ],
      related: [
        { ref: "KH-0121", title: "Cigna refund submission channels", reason: "Use this card when submitting the completed refund request." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 08:00 GST",
        lastReviewed: "31 Aug 2026, 09:40 GST",
        content: "Summary · Table · Flow · 3 files",
      },
    },
  },
  {
    ref: "KH-0121",
    title: "Cigna refund submission channels",
    path: "Insurance / Cigna / Refund / Submission channel",
    keywords: ["Cigna", "Refund", "Submission"],
    summary: "Use the current approved channels when submitting a completed Cigna refund request.",
    version: 2,
    updatedLabel: "Updated 29 Aug 2026, 12:15 GST",
    approvedBy: "Demo Manager",
    sections: {
      attachments: [
        { type: "PDF", name: "Cigna_Submission_Channels.pdf", role: "Main", size: "418 KB", uploader: "Demo Manager", date: "29 Aug 2026, 12:15 GST", action: "Preview" },
      ],
      related: [
        { ref: "KH-0184", title: "Cigna UAE reimbursement process", reason: "Use this card when preparing the reimbursement request before submission." },
      ],
      atAGlance: {
        effectiveFrom: "29 Aug 2026, 12:00 GST",
        lastReviewed: "29 Aug 2026, 12:15 GST",
        content: "Summary · Attachments · Related",
      },
    },
  },
  {
    ref: "KH-0072",
    title: "Regional assistance contacts",
    path: "Internal Team / Operations / Regional contacts",
    keywords: ["Contacts", "Regional", "Escalation"],
    summary: "Use these approved operational contacts when an escalation needs regional assistance.",
    version: 5,
    updatedLabel: "Updated 30 Aug 2026, 16:44 GST",
    approvedBy: "Demo Manager",
    sections: {
      attachments: [
        { type: "XLS", name: "Regional_Contacts.xlsx", role: "Main", size: "38 KB", uploader: "Demo Manager", date: "30 Aug 2026, 16:40 GST", action: "Open" },
      ],
      atAGlance: {
        effectiveFrom: "28 Aug 2026, 09:00 GST",
        lastReviewed: "30 Aug 2026, 16:44 GST",
        content: "Summary · Attachments",
      },
    },
  },
  {
    ref: "KH-0192",
    title: "Medical evacuation security arrangements",
    path: "Assistance Center / Medical evacuation / Arrangements / Security",
    keywords: ["Medical evacuation", "Security", "Arrangements"],
    summary: "Use this reference to coordinate the approved security arrangements for a medical evacuation.",
    version: 1,
    updatedLabel: "Updated 30 Aug 2026, 11:05 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Security arrangement approval",
        path: [
          { id: "escape-start", title: "Security request received", detail: "Start when the operations team requests security arrangements for an approved evacuation." },
          { id: "route-assessed", title: "Route assessed?", detail: "Confirm the approved route, threat level, and corridors before coordination begins.", decision: true },
          { id: "coordinator-assigned", title: "Coordinator assigned", detail: "Assign the approved regional coordinator and record the assignment in the operational system." },
          { id: "country-cleared", title: "Country cleared?", detail: "Verify entry clearances against the approved country matrix for the evacuation route.", decision: true },
          { id: "crew-briefed", title: "Crew briefed?", detail: "Confirm all crew completed the approved security briefing.", decision: true },
          { id: "medical-ready", title: "Medical team ready?", detail: "Confirm the medical team is present, equipped, and cleared for the route.", decision: true },
          { id: "escalation-approved", title: "Escalation approved?", detail: "For high-risk routes, the regional lead must approve before departure.", decision: true },
          { id: "handover-confirmed", title: "Handover confirmed", detail: "Confirm the handover to operations and the receiving team at destination." },
          { id: "debrief-scheduled", title: "Debrief scheduled", detail: "Schedule the post-mission debrief with the assigned crew within the approved window." },
        ],
        branches: {
          "route-assessed": [
            { id: "standard", label: "Standard", title: "Proceed with normal plan", detail: "Use the standard coordination plan for the approved route." },
            { id: "high-risk", label: "High risk", title: "Request front security assessment", detail: "Request a front security assessment before assigning coordination." },
          ],
          "country-cleared": [
            { id: "cleared", label: "Cleared", title: "Continue clearance handover", detail: "Continue with the clearance handover to the receiving team." },
            { id: "pending", label: "Pending", title: "Use interim corridor", detail: "Use the approved interim corridor while clearance is pending." },
            { id: "denied", label: "Denied", title: "Repeat route assessment", detail: "Return to the route assessment step with the denied clearance recorded." },
            { id: "no-cover", label: "No diplomatic cover", title: "Escalate to regional lead", detail: "Escalate through the approved regional escalation path before arranging." },
          ],
          "crew-briefed": [
            { id: "briefed-yes", label: "Yes", title: "Confirm briefing record", detail: "Confirm the briefing record is filed against the evacuation." },
            { id: "briefed-no", label: "No", title: "Deliver standard briefing", detail: "Deliver the approved standard security briefing to the crew." },
          ],
          "medical-ready": [
            { id: "ready-check", label: "Yes", title: "Confirm equipment check", detail: "Confirm the equipment check completed before departure." },
            { id: "standby", label: "No", title: "Hold until standby ready", detail: "Hold departure until the standby medical team is ready." },
          ],
          "escalation-approved": [
            { id: "approved", label: "Approved", title: "Proceed to handover", detail: "Proceed to the confirmed handover with the receiving team." },
            { id: "not-approved", label: "Not approved", title: "Return to route assessment", detail: "Return to the route assessment step with the escalation decision recorded." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "30 Aug 2026, 11:00 GST",
        lastReviewed: "30 Aug 2026, 11:05 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0163",
    title: "Emergency room triage protocol",
    path: "Healthcare Provider / Hospitals / Emergency & urgent care",
    keywords: ["Triage", "Emergency", "Hospitals", "Urgent care"],
    summary: "Use this approved triage protocol when a patient first presents at an in-network emergency room.",
    version: 2,
    updatedLabel: "Updated 28 Aug 2026, 10:20 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Emergency triage",
        path: [
          { id: "t-presented", title: "Patient presented", detail: "Start when the patient is logged at the emergency reception desk." },
          { id: "t-category", title: "Assign triage category", detail: "Assign the approved triage category using the in-network escalation matrix.", decision: true },
        ],
        branches: {
          "t-category": [
            { id: "urgent", label: "Urgent", title: "Fast-track to emergency bay", detail: "Move the patient to an emergency bay with the on-call team." },
            { id: "routine", label: "Routine", title: "Standard queue", detail: "Add the patient to the standard urgent-care queue in the approved system." },
          ],
        },
      },
      attachments: [
        { type: "PDF", name: "Emergency_Triage_Matrix.pdf", role: "Main", size: "512 KB", uploader: "Demo Manager", date: "28 Aug 2026, 10:15 GST", action: "Preview" },
        { type: "DOC", name: "ER_Reception_Checklist.docx", role: "Supporting", size: "96 KB", uploader: "Demo Manager", date: "28 Aug 2026, 10:18 GST", action: "Download" },
      ],
      related: [
        { ref: "KH-0192", title: "Medical evacuation security arrangements", reason: "Escalate to this reference when an emergency case may require evacuation coordination." },
      ],
      atAGlance: {
        effectiveFrom: "28 Aug 2026, 10:00 GST",
        lastReviewed: "28 Aug 2026, 10:20 GST",
        content: "Summary · Flow · Attachments · Related",
      },
    },
  },
  {
    ref: "KH-0204",
    title: "Air ambulance medical equipment standard",
    path: "Aviation Provider / Medical repatriation / Air ambulance",
    keywords: ["Air ambulance", "Equipment", "Medical repatriation"],
    summary: "Use this standard to confirm the required medical equipment before an air ambulance departs.",
    version: 1,
    updatedLabel: "Updated 27 Aug 2026, 14:05 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Required on-board equipment",
        columns: ["Equipment", "Quantity", "Checked by", "Record"],
        rows: [
          ["Oxygen supply", "2 units", "Medical lead", "Oxygen log"],
          ["Cardiac monitor", "1 unit", "Medical lead", "Equipment log"],
          ["Ventilator", "1 unit", "Medical lead", "Equipment log"],
          ["Defibrillator", "1 unit", "Pilot + medical", "Crew briefing"],
          ["Spinal board", "1 unit", "Loading team", "Handover sheet"],
        ],
      },
      attachments: [
        { type: "XLS", name: "Air_Ambulance_Equipment_Log.xlsx", role: "Main", size: "72 KB", uploader: "Demo Manager", date: "27 Aug 2026, 14:00 GST", action: "Open" },
      ],
      atAGlance: {
        effectiveFrom: "27 Aug 2026, 13:00 GST",
        lastReviewed: "27 Aug 2026, 14:05 GST",
        content: "Summary · Table · Attachments",
      },
    },
  },
  {
    ref: "KH-0151",
    title: "Private ambulance handover checklist",
    path: "Ground Transport / Private ambulance",
    keywords: ["Handover", "Private ambulance", "Transport"],
    summary: "Use this checklist at the receiving facility to confirm a complete and accurate handover.",
    version: 3,
    updatedLabel: "Updated 26 Aug 2026, 09:30 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Handover items",
        columns: ["Item", "Who confirms", "Recorded where"],
        rows: [
          ["Clinical notes", "Receiving clinician", "Handover sheet"],
          ["Medication reconciliation", "Medical lead", "Clinical system"],
          ["Equipment returned", "Loading team", "Ambulance log"],
          ["Time of arrival", "Driver", "Dispatch log"],
          ["Signature", "Receiving clinician", "Handover sheet"],
        ],
      },
      attachments: [
        { type: "PDF", name: "Ambulance_Handover_Checklist.pdf", role: "Main", size: "204 KB", uploader: "Demo Manager", date: "26 Aug 2026, 09:25 GST", action: "Preview" },
      ],
      atAGlance: {
        effectiveFrom: "26 Aug 2026, 09:00 GST",
        lastReviewed: "26 Aug 2026, 09:30 GST",
        content: "Summary · Table · Attachments",
      },
    },
  },
  {
    ref: "KH-0205",
    title: "Cigna eligibility check",
    path: "Insurance / Cigna / Eligibility",
    keywords: ["Cigna", "Eligibility", "Coverage", "Verification"],
    summary: "Use this check to confirm a Cigna member eligibility before any covered service is authorised.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 10:10 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Eligibility checks",
        columns: ["What to verify", "When", "Source"],
        rows: [
          ["Membership status", "Before every authorisation", "Cigna eligibility portal"],
          ["Coverage period", "Before every authorisation", "Policy schedule"],
          ["Network or cashless access", "Before every service", "Provider directory"],
          ["Pre-existing conditions", "First authorisation only", "Policy schedule"],
          ["Exclusions", "When a benefit is challenged", "Policy terms"],
        ],
      },
      related: [
        { ref: "KH-0184", title: "Cigna UAE reimbursement process", reason: "Confirm eligibility before assessing a reimbursement request." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 10:00 GST",
        lastReviewed: "01 Sep 2026, 10:10 GST",
        content: "Summary · Table · Related",
      },
    },
  },
  {
    ref: "KH-0206",
    title: "Cigna regional contacts",
    path: "Insurance / Cigna / Contacts",
    keywords: ["Cigna", "Contacts", "Escalation", "Regional"],
    summary: "Use the approved Cigna regional contacts for day-to-day operations and manager escalation.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 11:05 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Contact points",
        columns: ["Team", "Contact", "Use for", "Escalation"],
        rows: [
          ["Pre-authorisations", "PreAuth Desk", "Approvals", "Regional lead"],
          ["Refunds", "Refund Desk", "Reimbursements", "Manager"],
          ["Claims support", "Claims Help", "Status checks", "Manager"],
          ["Member accounts", "Account team", "Coverage letters", "Account lead"],
        ],
      },
      related: [
        { ref: "KH-0121", title: "Cigna refund submission channels", reason: "Use the approved channel before contacting the refund desk." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 11:00 GST",
        lastReviewed: "01 Sep 2026, 11:05 GST",
        content: "Summary · Table · Related",
      },
    },
  },
  {
    ref: "KH-0207",
    title: "Refund follow-up standards",
    path: "Insurance / Cigna / Refund / Refund follow-up",
    keywords: ["Cigna", "Refund", "Follow-up", "Reminder"],
    summary: "Use the approved follow-up windows and channels for Cigna refund cases under review.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 09:45 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Follow-up schedule",
        columns: ["Follow-up type", "Window", "Channel"],
        rows: [
          ["Status check", "Day 10", "Claims portal"],
          ["Reminder", "Day 20", "Approved contact"],
          ["Escalation", "Day 30", "Refund desk manager"],
          ["Member update", "Within 2 days", "Approved template"],
        ],
      },
      related: [
        { ref: "KH-0184", title: "Cigna UAE reimbursement process", reason: "Pair with this card when a follow-up belongs to an active reimbursement." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 09:40 GST",
        lastReviewed: "01 Sep 2026, 09:45 GST",
        content: "Summary · Table · Related",
      },
    },
  },
  {
    ref: "KH-0208",
    title: "Allianz claims intake",
    path: "Insurance / Allianz",
    keywords: ["Allianz", "Claims", "Intake"],
    summary: "Use this intake flow when an Allianz claim arrives so it is logged completely the first time.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 08:30 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Claims intake",
        path: [
          { id: "intake-received", title: "Claim received", detail: "Start when an Allianz claim is received through the approved intake channel." },
          { id: "package-complete", title: "Package complete?", detail: "Check the approved Allianz claim checklist before anything is logged.", decision: true },
        ],
        branches: {
          "package-complete": [
            { id: "intake-log", label: "Yes", title: "Log in Allianz portal", detail: "Log the complete claim in the Allianz portal with the approved case reference." },
            { id: "intake-missing", label: "No", title: "Request missing items", detail: "Request the missing items using the approved Allianz template." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 08:20 GST",
        lastReviewed: "01 Sep 2026, 08:30 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0209",
    title: "Bupa pre-authorisation",
    path: "Insurance / Bupa",
    keywords: ["Bupa", "Pre-authorisation", "Approval"],
    summary: "Use this flow to assess a Bupa pre-authorisation request against the approved evidence package.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 12:20 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Pre-authorisation",
        path: [
          { id: "auth-received", title: "Request received", detail: "Start when a Bupa pre-authorisation request is received with the approved form." },
          { id: "auth-complete", title: "Package complete?", detail: "Confirm the clinical summary, cost estimate, and provider details are present.", decision: true },
        ],
        branches: {
          "auth-complete": [
            { id: "auth-approve", label: "Yes", title: "Approve and notify", detail: "Approve in the Bupa portal and notify the member and provider with the reference." },
            { id: "auth-return", label: "No", title: "Send back for correction", detail: "Return the package using the approved correction template." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 12:10 GST",
        lastReviewed: "01 Sep 2026, 12:20 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0210",
    title: "Coverage verification",
    path: "Insurance / Coverage",
    keywords: ["Coverage", "Verification", "In-network", "Benefits"],
    summary: "Use this flow to verify benefit coverage before advising a member on any service.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 13:00 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Coverage verification",
        path: [
          { id: "cov-received", title: "Request received", detail: "Start when a coverage verification request is raised for a member." },
          { id: "cov-network", title: "Provider in network?", detail: "Check the approved provider directory for the requested service.", decision: true },
        ],
        branches: {
          "cov-network": [
            { id: "cov-confirm", label: "Yes", title: "Confirm benefit", detail: "Confirm the benefit and exclusions from the approved policy schedule." },
            { id: "cov-outside", label: "No", title: "Record out-of-network handling", detail: "Record out-of-network handling and advise the approved alternatives." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 12:55 GST",
        lastReviewed: "01 Sep 2026, 13:00 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0211",
    title: "Claims escalation priority",
    path: "Insurance / Claims",
    keywords: ["Claims", "Escalation", "Priority"],
    summary: "Use this priority matrix to decide how quickly a claims escalation must be handled.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 14:15 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Escalation priorities",
        columns: ["Priority", "Criteria", "Response", "Owner"],
        rows: [
          ["Urgent", "Member at risk or unwell", "Within 2 hours", "Team lead"],
          ["High", "Hospital awaiting decision", "Same day", "Case owner"],
          ["Medium", "Approval older than 48 hours", "Within 1 day", "Case owner"],
          ["Low", "General status question", "Within 3 days", "Any analyst"],
        ],
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 14:05 GST",
        lastReviewed: "01 Sep 2026, 14:15 GST",
        content: "Summary · Table",
      },
    },
  },
  {
    ref: "KH-0212",
    title: "Emergency priority queue",
    path: "Healthcare Provider / Hospitals / Emergency & urgent care",
    keywords: ["Emergency", "Triage", "Priority queue", "Hospitals"],
    summary: "Use this queue guide after triage to decide the review order in an emergency department.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 07:40 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Queue order",
        columns: ["Queuing level", "Criteria", "Review by"],
        rows: [
          ["Level 1", "Immediate life threat", "Senior clinician"],
          ["Level 2", "High risk of deterioration", "Within 10 minutes"],
          ["Level 3", "Stable but urgent", "Within 60 minutes"],
          ["Level 4", "Non-urgent follow-up", "Within 120 minutes"],
        ],
      },
      attachments: [
        { type: "PDF", name: "Re_triage_Queue_Guide.pdf", role: "Supporting · Table source", size: "96 KB", uploader: "Demo Manager", date: "01 Sep 2026, 07:35 GST", action: "Preview" },
      ],
      related: [
        { ref: "KH-0163", title: "Emergency room triage protocol", reason: "Assign the triage category before using this queue guide." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 07:30 GST",
        lastReviewed: "01 Sep 2026, 07:40 GST",
        content: "Summary · Table · 1 file · Related",
      },
    },
  },
  {
    ref: "KH-0213",
    title: "Wellbeing check-in calls",
    path: "Assistance Center / Member wellbeing",
    keywords: ["Wellbeing", "Check-in", "Calls"],
    summary: "Use this flow to run the approved wellbeing check-in call for members under extended care.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 15:30 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Check-in call",
        path: [
          { id: "well-scheduled", title: "Call scheduled", detail: "Start when the wellbeing check-in call is scheduled for the member." },
          { id: "well-reached", title: "Member reached?", detail: "Confirm the member took the call on the approved schedule.", decision: true },
        ],
        branches: {
          "well-reached": [
            { id: "well-done", label: "Yes", title: "Complete call record", detail: "Complete the approved call record and flag any follow-up." },
            { id: "well-retry", label: "No", title: "Retry within window", detail: "Retry using the approved retry window before escalation." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 15:20 GST",
        lastReviewed: "01 Sep 2026, 15:30 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0214",
    title: "Care coordination intake",
    path: "Assistance Center / Care coordination",
    keywords: ["Care coordination", "Intake", "Referral"],
    summary: "Use this intake capture to open a care coordination case with the approved record set.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 16:10 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Intake items",
        columns: ["Item", "Who completes", "Where recorded"],
        rows: [
          ["Member details", "Intake coordinator", "Operational system"],
          ["Clinical summary", "Referring clinician", "Case folder"],
          ["Consent record", "Intake coordinator", "Consent log"],
          ["Provider assigned", "Coordinator lead", "Case folder"],
        ],
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 16:00 GST",
        lastReviewed: "01 Sep 2026, 16:10 GST",
        content: "Summary · Table",
      },
    },
  },
  {
    ref: "KH-0215",
    title: "New-starter onboarding",
    path: "Internal Team / Training",
    keywords: ["Onboarding", "Training", "New starter"],
    summary: "Use this onboarding sequence for every new team member joining the hub.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 09:15 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Onboarding sequence",
        columns: ["Week", "Activity", "Owner"],
        rows: [
          ["Week 1", "Hub orientation and access", "Team lead"],
          ["Week 2", "Core process training", "Training lead"],
          ["Week 3", "Shadowing on live cases", "Buddy"],
          ["Week 4", "Standalone readiness review", "Team lead"],
        ],
      },
      attachments: [
        { type: "DOC", name: "Onboarding_Checklist.docx", role: "Main", size: "84 KB", uploader: "Demo Manager", date: "01 Sep 2026, 09:10 GST", action: "Download" },
      ],
      related: [
        { ref: "KH-0072", title: "Regional assistance contacts", reason: "Give the new starter the approved escalation contacts in week 2." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 09:00 GST",
        lastReviewed: "01 Sep 2026, 09:15 GST",
        content: "Summary · Table · 1 file · Related",
      },
    },
  },
  {
    ref: "KH-0216",
    title: "Escalation path reference",
    path: "Internal Team / Escalation",
    keywords: ["Escalation", "Levels", "Approval"],
    summary: "Use this flow to route an escalation to the correct level with the approved documentation.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 17:25 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Escalation routing",
        path: [
          { id: "esc-raised", title: "Escalation raised", detail: "Start when an escalation is raised on a live case." },
          { id: "esc-authority", title: "Within team authority?", detail: "Confirm whether the decision is inside the approved team authority matrix.", decision: true },
          { id: "esc-docs", title: "Documentation attached?", detail: "Confirm the required records are attached before the escalation moves up.", decision: true },
        ],
        branches: {
          "esc-authority": [
            { id: "esc-resolve", label: "Yes", title: "Resolve within team", detail: "Resolve within the team and record the outcome on the case." },
            { id: "esc-up", label: "No", title: "Raise to next level", detail: "Raise to the next approved level with the full case file." },
          ],
          "esc-docs": [
            { id: "esc-record", label: "Yes", title: "Record against case", detail: "Record the escalation and approval reference against the case." },
            { id: "esc-chase", label: "No", title: "Chase documentation", detail: "Chase the missing documentation before sending." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 17:20 GST",
        lastReviewed: "01 Sep 2026, 17:25 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0217",
    title: "Departure equipment audit",
    path: "Aviation Provider / Medical repatriation / Air ambulance",
    keywords: ["Air ambulance", "Equipment", "Audit", "Departure"],
    summary: "Use this audit before any air ambulance departure to confirm the approved equipment set.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 06:50 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Departure audit",
        columns: ["Item", "Count", "Checked by", "Record"],
        rows: [
          ["Defibrillator", "1 unit", "Medical lead", "Equipment log"],
          ["Spinal board", "1 unit", "Loading team", "Handover sheet"],
          ["Oxygen supply", "2 units", "Medical lead", "Oxygen log"],
          ["Monitoring kit", "1 unit", "Medical lead", "Equipment log"],
        ],
      },
      attachments: [
        { type: "XLS", name: "Departure_Equipment_Audit.xlsx", role: "Supporting · Table source", size: "48 KB", uploader: "Demo Manager", date: "01 Sep 2026, 06:45 GST", action: "Open" },
      ],
      related: [
        { ref: "KH-0204", title: "Air ambulance medical equipment standard", reason: "Audit against this standard before departure." },
      ],
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 06:40 GST",
        lastReviewed: "01 Sep 2026, 06:50 GST",
        content: "Summary · Table · 1 file · Related",
      },
    },
  },
  {
    ref: "KH-0218",
    title: "Coordination handover log",
    path: "Aviation Provider / Coordination",
    keywords: ["Coordination", "Handover", "Log"],
    summary: "Use this log to hand over a repatriation case between coordination shifts.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 18:05 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "Handover items",
        columns: ["Handover item", "Owner", "Record"],
        rows: [
          ["Active case list", "Coordination lead", "Case board"],
          ["Pending clearances", "Coordinator", "Clearance tracker"],
          ["Crew changes", "Operations", "Crew log"],
          ["Open actions", "Coordinator", "Action list"],
        ],
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 18:00 GST",
        lastReviewed: "01 Sep 2026, 18:05 GST",
        content: "Summary · Table",
      },
    },
  },
  {
    ref: "KH-0219",
    title: "Non-emergency transport booking",
    path: "Ground Transport / Non-emergency transport",
    keywords: ["Transport", "Booking", "Non-emergency"],
    summary: "Use this flow to book approved non-emergency transport for a member or patient.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 10:40 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "Transport booking",
        path: [
          { id: "nt-received", title: "Request received", detail: "Start when a non-emergency transport request is received with the approved details." },
          { id: "nt-vehicle", title: "Vehicle available?", detail: "Check the approved transport availability for the requested window.", decision: true },
        ],
        branches: {
          "nt-vehicle": [
            { id: "nt-confirm", label: "Yes", title: "Confirm booking", detail: "Confirm the booking and notify the requester with the reference." },
            { id: "nt-waitlist", label: "No", title: "Place on waitlist", detail: "Place the request on the approved waitlist and agree a review time." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "01 Sep 2026, 10:30 GST",
        lastReviewed: "01 Sep 2026, 10:40 GST",
        content: "Summary · Flow",
      },
    },
  },


{
    ref: "KH-0301",
    title: "DEMO HOW TO — chase a refund follow-up",
    path: "Insurance / Cigna / Refund / Refund follow-up",
    keywords: ["DEMO", "HOW TO", "Refund", "Follow-up", "Operations"],
    summary: "DEMO card. Use this procedure to chase a Cigna refund follow-up that is past its approved review date.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:10 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: refund follow-up",
        path: [
          { id: "rfu-start", title: "Follow-up due", detail: "DEMO. Start when the approved refund follow-up date has passed." },
          { id: "rfu-source", title: "Chase the operational channel", detail: "DEMO. Contact the approved channel with the case reference. Never place case data in Knowledge Hub." },
          { id: "rfu-answer", title: "Answer received?", detail: "DEMO. Wait for the operational confirmation before continuing.", decision: true },
        ],
        branches: {
          "rfu-answer": [
            { id: "rfu-resolve", label: "Yes", title: "Resolve and log", detail: "DEMO. Log the outcome in the approved operations tracker and close the follow-up." },
            { id: "rfu-remind", label: "No", title: "Next reminder", detail: "DEMO. Escalate using the DEMO escalation ladder and set the next reminder." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 09:00 GST",
        lastReviewed: "02 Sep 2026, 09:10 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0302",
    title: "DEMO Table — approved submission channels",
    path: "Insurance / Cigna / Refund / Submission channel",
    keywords: ["DEMO", "Table", "Submission", "Channels", "Operations"],
    summary: "DEMO card. Reference table of the approved channels for submitting a Cigna refund request.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:15 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: submission channels",
        columns: ["Channel", "Used for", "Availability", "Notes"],
        rows: [
          ["Operational portal", "Standard refund submissions", "24 / 7", "DEMO. Confirm current version before use"],
          ["Email drop-box", "Supporting documents", "Working hours", "DEMO. Approved mailbox only"],
          ["Regional coordination", "Urgent or blocked requests", "On-call", "DEMO. Use the DEMO escalation ladder"],
        ],
      },
      related: [
        { ref: "KH-0184", title: "Cigna UAE reimbursement process", reason: "DEMO. Use this card for the full reimbursement assessment." },
        { ref: "KH-0301", title: "DEMO HOW TO — chase a refund follow-up", reason: "DEMO. Use this card when chasing a pending outcome." },
      ],
    },
  },
  {
    ref: "KH-0303",
    title: "DEMO Info — eligibility checks at a glance",
    path: "Insurance / Cigna / Eligibility",
    keywords: ["DEMO", "Info", "Eligibility", "Glance", "Operations"],
    summary: "DEMO card. At-a-glance information for the common Cigna eligibility checks that operations performs.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:20 GST",
    approvedBy: "Demo Manager",
    sections: {
      attachments: [
        { type: "PDF", name: "DEMO_Eligibility_OnePager.pdf", role: "Main", size: "210 KB", uploader: "Demo Manager", date: "02 Sep 2026, 09:18 GST", action: "Preview" },
      ],
      related: [
        { ref: "KH-0305", title: "DEMO Process — coverage verification", reason: "DEMO. Check the DEMO coverage verification flow for out-of-scope items." },
      ],
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 09:00 GST",
        lastReviewed: "02 Sep 2026, 09:20 GST",
        content: "Summary · 1 file · Related",
      },
    },
  },
  {
    ref: "KH-0304",
    title: "DEMO Quick reference — Cigna contacts",
    path: "Insurance / Cigna / Contacts",
    keywords: ["DEMO", "Quick reference", "Contacts", "Operations"],
    summary: "DEMO card. Quick reference of the approved Cigna contact points used by operations.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:25 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: contacts",
        columns: ["Contact", "Purpose", "Reachability", "Operational note"],
        rows: [
          ["Account manager", "Escalations", "Business hours", "DEMO. First point for blocked claims"],
          ["Claims line", "Status checks", "24 / 7 IVR", "DEMO. Reference the case number"],
          ["Medical line", "Eligibility questions", "Business hours", "DEMO. Confirm cover before care"],
        ],
      },
    },
  },
  {
    ref: "KH-0305",
    title: "DEMO Process — coverage verification",
    path: "Insurance / Coverage",
    keywords: ["DEMO", "Process", "Coverage", "Verification", "Operations"],
    summary: "DEMO card. Process for verifying member coverage before an operation commits services.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:30 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: coverage verification",
        path: [
          { id: "cv-start", title: "Verify request received", detail: "DEMO. Receive the coverage verification request with approved member details." },
          { id: "cv-plan", title: "Check plan in operational system", detail: "DEMO. Confirm the plan, limits and exclusions in the approved operational system." },
          { id: "cv-decision", title: "Coverage confirmed?", detail: "DEMO. Decide using the operational confirmation only.", decision: true },
        ],
        branches: {
          "cv-decision": [
            { id: "cv-approved", label: "Yes", title: "Confirm coverage", detail: "DEMO. Send the approved confirmation with reference details." },
            { id: "cv-escalate", label: "No", title: "Escalate with evidence", detail: "DEMO. Escalate using the DEMO escalation ladder with the exclusion cited." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 09:30 GST",
        lastReviewed: "02 Sep 2026, 09:30 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0306",
    title: "DEMO HOW TO — assemble a claim pack",
    path: "Insurance / Claims",
    keywords: ["DEMO", "HOW TO", "Claim", "Pack", "Operations"],
    summary: "DEMO card. Steps to assemble a claim pack before submission to the insurer.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:35 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: claim pack",
        path: [
          { id: "cp-start", title: "Gather claim documents", detail: "DEMO. Collect the approved claim documents from the operational system." },
          { id: "cp-check", title: "Run the assembly checklist", detail: "DEMO. Confirm every item from the DEMO checklist is present and current." },
          { id: "cp-order", title: "Order the pack", detail: "DEMO. Arrange per the DEMO Table: cover sheet, forms, evidence, notes." },
        ],
        branches: {},
      },
      attachments: [
        { type: "XLS", name: "DEMO_ClaimPack_Checklist.xlsx", role: "Main", size: "96 KB", uploader: "Demo Manager", date: "02 Sep 2026, 09:34 GST", action: "Open" },
      ],
    },
  },
  {
    ref: "KH-0307",
    title: "DEMO Info — Allianz differences",
    path: "Insurance / Allianz",
    keywords: ["DEMO", "Info", "Allianz", "Differences", "Operations"],
    summary: "DEMO card. Info about how Allianz handling differs from the Cigna operational baseline.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:40 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: Allianz vs baseline",
        columns: ["Area", "Baseline", "Allianz difference", "Operational impact"],
        rows: [
          ["Claim window", "90 days", "60 days", "DEMO. Chase documents earlier"],
          ["Channel", "Portal", "Email drop-box", "DEMO. Use the Allianz mail alias"],
          ["Approval", "Written", "System auto", "DEMO. Trust the operational tick"],
        ],
      },
    },
  },
  {
    ref: "KH-0308",
    title: "DEMO Table — Bupa cover summary",
    path: "Insurance / Bupa",
    keywords: ["DEMO", "Table", "Bupa", "Cover", "Operations"],
    summary: "DEMO card. Table summarising the common Bupa cover points used in operations.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:45 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: Bupa cover",
        columns: ["Item", "Covered?", "Kick-out", "Operational note"],
        rows: [
          ["Outpatient care", "Yes", "Specialist letter", "DEMO. Confirm referral first"],
          ["Dental", "Plan dependent", "Check plan group", "DEMO. Verify in operational system"],
          ["Pre-existing", "Excluded", "Declaration", "DEMO. Escalate if ambiguous"],
        ],
      },
    },
  },
  {
    ref: "KH-0309",
    title: "DEMO Process — emergency escalation",
    path: "Healthcare Provider / Hospitals / Emergency & urgent care",
    keywords: ["DEMO", "Process", "Emergency", "Escalation", "Operations"],
    summary: "DEMO card. Process for escalating emergency cases from the hospital side to operations.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:50 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: emergency escalation",
        path: [
          { id: "ee-start", title: "Emergency contact received", detail: "DEMO. Take the call on the approved emergency line and log it." },
          { id: "ee-class", title: "Classify severity", detail: "DEMO. Use the DEMO severity table: red, amber, green.", decision: true },
        ],
        branches: {
          "ee-class": [
            { id: "ee-red", label: "Red", title: "Immediate coordination", detail: "DEMO. Page the on-call coordinator and open the DEMO runbook." },
            { id: "ee-amber", label: "Amber", title: "Same-day follow-up", detail: "DEMO. Assign an operations owner and chase before shift end." },
            { id: "ee-green", label: "Green", title: "Log and monitor", detail: "DEMO. Record in the DEMO Log and monitor next business day." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 09:50 GST",
        lastReviewed: "02 Sep 2026, 09:50 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0310",
    title: "DEMO HOW TO — register a clinic referral",
    path: "Healthcare Provider / Clinics",
    keywords: ["DEMO", "HOW TO", "Clinic", "Referral", "Operations"],
    summary: "DEMO card. Steps to register a clinic referral in the operational system.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 09:55 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: clinic referral",
        path: [
          { id: "cr-start", title: "Referral received", detail: "DEMO. Receive the clinic referral with approved details." },
          { id: "cr-reg", title: "Register in operational system", detail: "DEMO. Create the referral record with the correct clinic and priority." },
          { id: "cr-ack", title: "Acknowledge to requester", detail: "DEMO. Send the registry reference to the requester." },
        ],
        branches: {},
      },
      related: [
        { ref: "KH-0305", title: "DEMO Process — coverage verification", reason: "DEMO. Verify member coverage before the clinic visit." },
      ],
    },
  },
  {
    ref: "KH-0311",
    title: "DEMO Info — diagnostic turnaround",
    path: "Healthcare Provider / Diagnostics",
    keywords: ["DEMO", "Info", "Diagnostics", "Turnaround", "Operations"],
    summary: "DEMO card. Info on expected diagnostic result turnaround windows used by operations.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:00 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: turnaround",
        columns: ["Test", "Standard", "Urgent", "Operational note"],
        rows: [
          ["Blood panels", "24 h", "4 h", "DEMO. Chase via the lab line"],
          ["Imaging", "48 h", "6 h", "DEMO. Escalate red flags"],
          ["Biopsy", "72 h", "24 h", "DEMO. Confirm courier slot"],
        ],
      },
    },
  },
  {
    ref: "KH-0312",
    title: "DEMO Runbook — air ambulance standby",
    path: "Aviation Provider / Medical repatriation / Air ambulance",
    keywords: ["DEMO", "Runbook", "Air ambulance", "Standby", "Operations"],
    summary: "DEMO card. Runbook for air ambulance standby during a medical repatriation window.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:05 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: standby roles",
        columns: ["Role", "Owner", "Responsibility", "Technical check"],
        rows: [
          ["Ops lead", "Duty manager", "Decision point", "DEMO. Confirm runway slots"],
          ["Medical lead", "Flight medic", "Clinical handover", "DEMO. Verify kit seal"],
          ["Logistics", "Coordinator", "Transport link", "DEMO. Confirm ambulance timing"],
        ],
      },
      flow: {
        title: "DEMO Process: standby",
        path: [
          { id: "ab-start", title: "Standby window opens", detail: "DEMO. Open the standby window and confirm each role is ready." },
          { id: "ab-call", title: "Departure call received", detail: "DEMO. Receive the departure call from operations.", decision: true },
        ],
        branches: {
          "ab-call": [
            { id: "ab-go", label: "Go", title: "Execute repatriation", detail: "DEMO. Run the approved DEMO runbook from first wheel moving." },
            { id: "ab-hold", label: "Hold", title: "Maintain standby", detail: "DEMO. Keep the window and re-confirm slot every 2 hours." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 10:05 GST",
        lastReviewed: "02 Sep 2026, 10:05 GST",
        content: "Summary · Table · Flow",
      },
    },
  },
  {
    ref: "KH-0313",
    title: "DEMO Process — repatriation handover",
    path: "Aviation Provider / Coordination",
    keywords: ["DEMO", "Process", "Repatriation", "Handover", "Operations"],
    summary: "DEMO card. Handover procedure between coordination shifts during an active repatriation.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:10 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: handover",
        path: [
          { id: "hh-start", title: "Shift handover due", detail: "DEMO. Prepare the handover pack from the DEMO Log." },
          { id: "hh-run", title: "Run the handover checklist", detail: "DEMO. Cover: open cases, standby, contacts, pending decisions." },
          { id: "hh-sign", title: "Sign the handover", detail: "DEMO. Sign in the operational system to transfer ownership." },
        ],
        branches: {},
      },
      attachments: [
        { type: "DOC", name: "DEMO_Handover_Template.docx", role: "Main", size: "88 KB", uploader: "Demo Manager", date: "02 Sep 2026, 10:08 GST", action: "Download" },
      ],
    },
  },
  {
    ref: "KH-0314",
    title: "DEMO Table — vehicle options",
    path: "Ground Transport / Non-emergency transport",
    keywords: ["DEMO", "Table", "Vehicle", "Options", "Operations"],
    summary: "DEMO card. Table of approved vehicle options for non-emergency transport bookings.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:15 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: vehicles",
        columns: ["Vehicle", "Capacity", "Use for", "Operational note"],
        rows: [
          ["Standard sedan", "1–2", "Clinics, workups", "DEMO. First choice for low-acuity"],
          ["WAV van", "1 chair user", "Wheelchair", "DEMO. Confirm ramp slot"],
          ["Stretcher van", "1 supine", "Lying transfers", "DEMO. Medical clearance required"],
        ],
      },
      related: [
        { ref: "KH-0219", title: "Non-emergency transport booking", reason: "DEMO. Use this card to book the selected vehicle." },
      ],
    },
  },
  {
    ref: "KH-0315",
    title: "DEMO Checklist — private ambulance dispatch",
    path: "Ground Transport / Private ambulance",
    keywords: ["DEMO", "Checklist", "Ambulance", "Dispatch", "Operations"],
    summary: "DEMO card. Checklist used by operations before dispatching a private ambulance.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:20 GST",
    approvedBy: "Demo Manager",
    sections: {
      attachments: [
        { type: "PDF", name: "DEMO_Dispatch_Checklist.pdf", role: "Main", size: "150 KB", uploader: "Demo Manager", date: "02 Sep 2026, 10:18 GST", action: "Preview" },
      ],
      flow: {
        title: "DEMO Process: dispatch",
        path: [
          { id: "pd-start", title: "Dispatch request", detail: "DEMO. Take the dispatch request and classify severity." },
          { id: "pd-confirm", title: "Confirm crew and vehicle", detail: "DEMO. Match crew certification to the DEMO matrix." },
          { id: "pd-release", title: "Release the unit", detail: "DEMO. Release with ETA and notify the requester." },
        ],
        branches: {},
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 10:20 GST",
        lastReviewed: "02 Sep 2026, 10:20 GST",
        content: "Summary · Flow · 1 file",
      },
    },
  },
  {
    ref: "KH-0316",
    title: "DEMO Process — intake of a care request",
    path: "Assistance Center / Care coordination",
    keywords: ["DEMO", "Process", "Intake", "Care coordination", "Operations"],
    summary: "DEMO card. Intake steps for a care coordination request received by the assistance center.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:25 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: intake",
        path: [
          { id: "ci-start", title: "Request logged", detail: "DEMO. Log the request with approved triage fields." },
          { id: "ci-triage", title: "Triage urgency", detail: "DEMO. Use the DEMO red / amber / green rules.", decision: true },
        ],
        branches: {
          "ci-triage": [
            { id: "ci-route", label: "Urgent", title: "Route to on-call", detail: "DEMO. Page the on-call coordinator immediately." },
            { id: "ci-assign", label: "Routine", title: "Assign operations owner", detail: "DEMO. Assign the next available owner and set the follow-up." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 10:25 GST",
        lastReviewed: "02 Sep 2026, 10:25 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0317",
    title: "DEMO Info — security escort on evac",
    path: "Assistance Center / Medical evacuation / Arrangements / Security",
    keywords: ["DEMO", "Info", "Security", "Escort", "Operations"],
    summary: "DEMO card. Info about when a security escort is required during evacuation arrangements.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:30 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: escort rules",
        columns: ["Situation", "Escort?", "Provided by", "Operational note"],
        rows: [
          ["Transit via staging area", "Yes", "Local partner", "DEMO. Confirm headcount"],
          ["Direct to aircraft", "No", "—", "DEMO. Verify access badge"],
          ["High-risk corridor", "Always", "Ops security lead", "DEMO. Brief before transit"],
        ],
      },
    },
  },
  {
    ref: "KH-0318",
    title: "DEMO HOW TO — obtain departure clearance",
    path: "Assistance Center / Medical evacuation / Clearance",
    keywords: ["DEMO", "HOW TO", "Clearance", "Departure", "Operations"],
    summary: "DEMO card. Steps to obtain departure clearance for a medical evacuation flight.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:35 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: clearance",
        path: [
          { id: "oc-start", title: "Prepare clearance bundle", detail: "DEMO. Assemble manifest, medical pack and route forms." },
          { id: "oc-submit", title: "Submit for clearance", detail: "DEMO. Submit to the approved authority with the correct reference." },
          { id: "oc-wait", title: "Await decision", detail: "DEMO. Track in the operational system.", decision: true },
        ],
        branches: {
          "oc-wait": [
            { id: "oc-ok", label: "Granted", title: "Confirm slot", detail: "DEMO. Confirm the departure slot and notify the crew." },
            { id: "oc-hold", label: "Held", title: "Agree review time", detail: "DEMO. Agree a review time and keep standby active." },
          ],
        },
      },
    },
  },
  {
    ref: "KH-0319",
    title: "DEMO Log — wellbeing call log",
    path: "Assistance Center / Member wellbeing",
    keywords: ["DEMO", "Log", "Wellbeing", "Call log", "Operations"],
    summary: "DEMO card. Fields used by operations when logging member wellbeing calls.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:40 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: call fields",
        columns: ["Field", "Required", "Default", "Operational note"],
        rows: [
          ["Member reference", "Yes", "—", "DEMO. Pull from approved record"],
          ["Call sentiment", "Yes", "Neutral", "DEMO. Use the sentiment scale"],
          ["Follow-up due", "Yes", "Next business day", "DEMO. Auto-set per rule"],
        ],
      },
    },
  },
  {
    ref: "KH-0320",
    title: "DEMO Quick reference — on-call rota",
    path: "Internal Team / Operations / Regional contacts",
    keywords: ["DEMO", "Quick reference", "Rota", "On-call", "Operations"],
    summary: "DEMO card. Quick reference for the operations on-call rota and who to reach.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:45 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: rota",
        columns: ["Role", "Coverage", "Channel", "Operational note"],
        rows: [
          ["Ops on-call", "24 / 7", "Regional coordination", "DEMO. First escalation point"],
          ["Medical on-call", "24 / 7", "Medical line", "DEMO. Clinical decisions only"],
          ["Transport on-call", "06:00–22:00", "Dispatch line", "DEMO. Overnight via ops on-call"],
        ],
      },
    },
  },
  {
    ref: "KH-0321",
    title: "DEMO Process — escalation ladder",
    path: "Internal Team / Escalation",
    keywords: ["DEMO", "Process", "Escalation", "Ladder", "Operations"],
    summary: "DEMO card. The escalation ladder operations follows when a case is blocked.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:50 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: escalation",
        path: [
          { id: "el-start", title: "Case blocked", detail: "DEMO. Start when the operational owner cannot resolve within the SLA." },
          { id: "el-level", title: "Pick the escalation level", detail: "DEMO. Use the DEMO SOP matrix to pick level 1 / 2 / 3.", decision: true },
        ],
        branches: {
          "el-level": [
            { id: "el-1", label: "Level 1", title: "Team lead", detail: "DEMO. First-line escalation within the shift." },
            { id: "el-2", label: "Level 2", title: "Duty manager", detail: "DEMO. Cross-team decisions and waivers." },
            { id: "el-3", label: "Level 3", title: "Director on-call", detail: "DEMO. Client-impacting or financially material." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 10:50 GST",
        lastReviewed: "02 Sep 2026, 10:50 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0322",
    title: "DEMO Info — training calendar",
    path: "Internal Team / Training",
    keywords: ["DEMO", "Info", "Training", "Calendar", "Operations"],
    summary: "DEMO card. Info about the operations training calendar and mandatory sessions.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 10:55 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: training",
        columns: ["Session", "Audience", "Frequency", "Operational note"],
        rows: [
          ["DEMO onboarding", "New team members", "Quarterly", "DEMO. Complete before first shift"],
          ["DEMO refresh", "All operations", "Semi-annual", "DEMO. Renewal required"],
          ["DEMO drill", "On-call team", "Monthly", "DEMO. Simulated escalation"],
        ],
      },
      attachments: [
        { type: "XLS", name: "DEMO_Training_Calendar.xlsx", role: "Supporting · Table source", size: "72 KB", uploader: "Demo Manager", date: "02 Sep 2026, 10:53 GST", action: "Open" },
      ],
    },
  },
  {
    ref: "KH-0323",
    title: "DEMO Contacts — account team roles",
    path: "Client & Company / Account / Roles & contacts",
    keywords: ["DEMO", "Contacts", "Account", "Roles", "Operations"],
    summary: "DEMO card. Roles and contacts on the client account that operations may need.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:00 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: account roles",
        columns: ["Role", "Who", "Operations reach", "Note"],
        rows: [
          ["Account sponsor", "Client lead", "Via account manager", "DEMO. Approvals at level 3"],
          ["HR liaison", "People ops", "Via onboarding", "DEMO. Health plan questions"],
          ["Finance", "Billing", "Via reporting", "DEMO. Invoices and credits"],
        ],
      },
    },
  },
  {
    ref: "KH-0324",
    title: "DEMO Info — who does what on the account",
    path: "Client & Company / Account / Roles & contacts",
    keywords: ["DEMO", "Info", "Account", "Operational map"],
    summary: "DEMO card. At-a-glance map of operational ownership across the account lifecycle.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:05 GST",
    approvedBy: "Demo Manager",
    sections: {
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 11:00 GST",
        lastReviewed: "02 Sep 2026, 11:05 GST",
        content: "Summary · Related",
      },
      related: [
        { ref: "KH-0323", title: "DEMO Contacts — account team roles", reason: "DEMO. Look up the actual role holders." },
        { ref: "KH-0326", title: "DEMO HOW TO — run the weekly ops report", reason: "DEMO. Reporting owner decides the weekly output." },
      ],
    },
  },
  {
    ref: "KH-0325",
    title: "DEMO Table — policy document map",
    path: "Client & Company / Policy",
    keywords: ["DEMO", "Table", "Policy", "Documents", "Operations"],
    summary: "DEMO card. Map of the client policy documents and where operations finds them.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:10 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: policy map",
        columns: ["Document", "Location", "Version source", "Operations note"],
        rows: [
          ["Master service agreement", "Contract vault", "Legal owner", "DEMO. Baseline for level 3"],
          ["Operating manual", "Client portal", "Account manager", "DEMO. Check before level 1"],
          ["Addenda", "Contract vault", "Legal owner", "DEMO. Attach to change requests"],
        ],
      },
    },
  },
  {
    ref: "KH-0326",
    title: "DEMO HOW TO — run the weekly ops report",
    path: "Client & Company / Reporting",
    keywords: ["DEMO", "HOW TO", "Reporting", "Weekly", "Operations"],
    summary: "DEMO card. Steps to produce and distribute the weekly operations report.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:15 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: weekly report",
        path: [
          { id: "wr-start", title: "Collect the week slice", detail: "DEMO. Pull the approved operational data for the window." },
          { id: "wr-build", title: "Build the DEMO template", detail: "DEMO. Use the DEMO Template snapshot and fill every figure." },
          { id: "wr-check", title: "Peer check", detail: "DEMO. A second owner checks figures against the source.", decision: true },
        ],
        branches: {
          "wr-check": [
            { id: "wr-send", label: "Ok", title: "Send to client", detail: "DEMO. Send via the approved reporting channel." },
            { id: "wr-fix", label: "Discrepancy", title: "Correct and re-check", detail: "DEMO. Fix the discrepancy and re-run the peer check." },
          ],
        },
      },
      attachments: [
        { type: "XLS", name: "DEMO_Weekly_Report_Template.xlsx", role: "Main", size: "110 KB", uploader: "Demo Manager", date: "02 Sep 2026, 11:13 GST", action: "Open" },
      ],
    },
  },
  {
    ref: "KH-0327",
    title: "DEMO SOP — escalation triage matrix",
    path: "Internal Team / Escalation",
    keywords: ["DEMO", "SOP", "Triage", "Matrix", "Operations"],
    summary: "DEMO card. Triage matrix used to pick the correct escalation level.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:20 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: triage matrix",
        columns: ["Trigger", "Level", "Owner", "SLA"],
        rows: [
          ["SLA breach risk", "1", "Team lead", "DEMO. Within shift"],
          ["Financial impact", "2", "Duty manager", "DEMO. Within hours"],
          ["Client escalation", "3", "Director on-call", "DEMO. Immediate"],
        ],
      },
      related: [
        { ref: "KH-0321", title: "DEMO Process — escalation ladder", reason: "DEMO. Run the ladder once the level is selected." },
      ],
    },
  },
  {
    ref: "KH-0328",
    title: "DEMO FAQ — eligibility questions",
    path: "Insurance / Cigna / Eligibility",
    keywords: ["DEMO", "FAQ", "Eligibility", "Operations"],
    summary: "DEMO card. Frequently asked eligibility questions and their approved answers.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:25 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: FAQ",
        columns: ["Question", "Answer", "Source"],
        rows: [
          ["Is dental covered?", "Plan dependent", "DEMO. Verify in operational system"],
          ["Does cover apply out of network?", "Emergency only", "DEMO. Confirmed policy"],
          ["Can coverage be pre-checked?", "Yes up to 30 days", "DEMO. Use DEMO coverage flow"],
        ],
      },
    },
  },
  {
    ref: "KH-0329",
    title: "DEMO KPI — turnaround to reporting",
    path: "Healthcare Provider / Diagnostics",
    keywords: ["DEMO", "KPI", "Turnaround", "Reporting", "Operations"],
    summary: "DEMO card. KPI definitions for the diagnostics turnaround-to-reporting metric.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:30 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: KPIs",
        columns: ["Metric", "Target", "Measure", "Operational note"],
        rows: [
          ["Turnaround to report", "48 h", "Clock to sign-off", "DEMO. Exclude re-runs"],
          ["Call-back within", "1 h", "Contact time", "DEMO. Track in DEMO Log"],
          ["Red-flag capture", "100%", "Escalation record", "DEMO. Audit monthly"],
        ],
      },
    },
  },
  {
    ref: "KH-0330",
    title: "DEMO Red flag — weather hold on standby",
    path: "Aviation Provider / Medical repatriation / Air ambulance",
    keywords: ["DEMO", "Red flag", "Weather", "Standby", "Operations"],
    summary: "DEMO card. Red flag conditions that hold an air ambulance standby and the required action.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:35 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: weather hold",
        path: [
          { id: "wh-start", title: "Weather alert received", detail: "DEMO. Ops receives the weather alert for the corridor." },
          { id: "wh-decision", title: "Within go limits?", detail: "DEMO. Compare against the approved weather envelope.", decision: true },
        ],
        branches: {
          "wh-decision": [
            { id: "wh-go", label: "Within", title: "Continue standby", detail: "DEMO. Log the confirmation for the crew." },
            { id: "wh-hold", label: "Outside", title: "Hold and re-plan", detail: "DEMO. Hold the standby, notify medical lead, re-check every 30 minutes." },
          ],
        },
      },
      atAGlance: {
        effectiveFrom: "02 Sep 2026, 11:35 GST",
        lastReviewed: "02 Sep 2026, 11:35 GST",
        content: "Summary · Flow",
      },
    },
  },
  {
    ref: "KH-0331",
    title: "DEMO Scenario — follow-up call tree",
    path: "Assistance Center / Member wellbeing",
    keywords: ["DEMO", "Scenario", "Follow-up", "Wellbeing", "Operations"],
    summary: "DEMO card. Scenario-based follow-up call tree for member wellbeing calls.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:40 GST",
    approvedBy: "Demo Manager",
    sections: {
      flow: {
        title: "DEMO Process: call tree",
        path: [
          { id: "ft-start", title: "Follow-up call due", detail: "DEMO. A call is due per the DEMO Log field defaults." },
          { id: "ft-tone", title: "Assess tone", detail: "DEMO. Use the approved sentiment scale.", decision: true },
        ],
        branches: {
          "ft-tone": [
            { id: "ft-green", label: "Positive", title: "Close and confirm", detail: "DEMO. Close the follow-up and confirm the next review." },
            { id: "ft-amber", label: "Concern", title: "Set early follow-up", detail: "DEMO. Set an early follow-up and notify the care lead." },
            { id: "ft-red", label: "Distress", title: "Route to care lead", detail: "DEMO. Route immediately with a handover note." },
          ],
        },
      },
    },
  },
  {
    ref: "KH-0332",
    title: "DEMO Template — operations snapshot",
    path: "Client & Company / Reporting",
    keywords: ["DEMO", "Template", "Snapshot", "Operations"],
    summary: "DEMO card. Template layout for the client operations snapshot deck.",
    version: 1,
    updatedLabel: "Updated 02 Sep 2026, 11:45 GST",
    approvedBy: "Demo Manager",
    sections: {
      table: {
        title: "DEMO Table: snapshot sections",
        columns: ["Section", "Content", "Owner", "DEMO sample"],
        rows: [
          ["Open cases", "Count by priority", "Ops lead", "5·3·1"],
          ["SLA health", "Within / breached", "Reporting", "94% within"],
          ["Escalations", "Levels used", "Duty manager", "2 level-1"],
          ["Week ahead", "Known risks", "Ops lead", "Standby window"],
        ],
      },
      attachments: [
        { type: "PPT", name: "DEMO_Snapshot_Deck.pptx", role: "Main", size: "340 KB", uploader: "Demo Manager", date: "02 Sep 2026, 11:43 GST", action: "Download" },
      ],
      related: [
        { ref: "KH-0326", title: "DEMO HOW TO — run the weekly ops report", reason: "DEMO. The snapshot feeds the weekly report." },
      ],
    },
  },
];

const currentInformation = {
  announcements: [
    { kind: "Urgent announcement", title: "Temporary escalation channel", body: "Use the regional coordination line while the normal channel is unavailable.", meta: ["Published 01 Sep, 08:10 GST", "Ends 01 Sep, 18:00 GST"], urgent: true, featured: true },
    { kind: "Announcement", title: "Updated blank form available", body: "A new approved blank reimbursement form is attached to KH-0184.", meta: ["Published 31 Aug, 14:20 GST", "Ends 05 Sep, 18:00 GST"] },
  ],
  events: [
    { kind: "Event", title: "Regional operations briefing", body: "A scheduled briefing for operations teams.", meta: ["03 Sep, 10:00 GST", "Online", "Starts in 2 days"], featured: true },
    { kind: "Training", title: "Knowledge Hub manager orientation", body: "Walkthrough of drafts, versioning, and the Knowledge Tree.", meta: ["05 Sep, 14:00 GST", "Training room 2"] },
  ],
  changes: [
    { kind: "Operational change", sector: "insurance", subcategory: "cigna", title: "Cigna reimbursement update", body: "Version 3 becomes effective at the stated time. Open the linked card for the approved wording.", meta: ["Effective 01 Sep, 08:00 GST", "Linked: KH-0184"], featured: true },
    { kind: "Operational change", sector: "internal-team", subcategory: "operations", title: "Regional contact rotation", body: "A revised operational contact list will replace the current version.", meta: ["Effective 04 Sep, 09:00 GST", "Linked: KH-0072"] },
  ],
  celebrations: [
    { kind: "Celebration", title: "Quality milestone reached", body: "Thank you to the team for completing the document review cycle.", meta: ["01 Sep, 08:00 GST", "02 Sep, 18:00 GST"], featured: true },
  ],
};

const lifecycleRows = [
  { status: "published", ref: "KH-0184", title: "Cigna UAE reimbursement process", meta: "Version 3 · Updated 31 Aug 2026, 09:40 GST", label: "Published" },
  { status: "published", ref: "KH-0121", title: "Cigna refund submission channels", meta: "Version 2 · Updated 29 Aug 2026, 12:15 GST", label: "Published" },
  { status: "review", ref: "KH-0072", title: "Regional assistance contacts", meta: "Version 5 · Review reminder reached 01 Sep 2026", label: "Review Due" },
  { status: "archived", ref: "KH-0041", title: "Old reimbursement email channel", meta: "Archived 20 Aug 2026 · Replacement: KH-0121", label: "Archived" },
];

let currentWorkspace = "agent";
// Future production permission decides whether Manager View is available. When the
// current user is not manager-authorized, set authorizedManager=false and the Manager
// View switch is hidden/disabled. This prototype defaults to authorized.
let authorizedManager = true;
let currentOrbitNode = hierarchy;
let orbitPath = [hierarchy];
let orbitPage = 0;
let topicPage = 0;
let cardReturnPath = [];
let topicQuery = "";
let lastSearch = "";
let agentSearchActive = false;
let lastSearchScopeId = "root";
let searchDebounce;
let cardOrigin = "orbit";
let orbitKeywordChips = [];
let orbitSelectedKeywords = new Set();
let orbitKeywordSectionOpen = false;
let toastTimer;
let selectedFileKind = "intake";
let currentOpenCard = null;
let currentCardSection = null;
const SAVED_CARDS_STORAGE_KEY = "knowledge-hub.saved-cards";
let savedCards = loadSavedCards();
let savedReviewReturnState = null;
const reviewOpenSections = {};
const reviewFlowDetails = {};
let flowFullscreen = false;
let fullscreenFlowCard = null;
let fullscreenFlowDraft = null;
let fullscreenFlowEditHost = null;
let fullscreenFlowLayoutMode = false;
let lastFlowZoomAction = "in";
let flowZoom = 1;
let treeSelected = "insurance";
const treeExpanded = new Set(["root"]);
const queuedFiles = { agent: [], intake: [] };

var agentDraftsState = { filter: { sector: "all", node: "all", type: "all", stage: "all" } };
var pendingState = { filter: { agent: "all", sector: "all", node: "all", type: "all", status: "all" } };

var wfState = null;

// Initialize repositories and workflow state early
var WorkflowStorage = {
  KEYS: {
    counters: "kh.wf.counters",
    agentDrafts: "kh.wf.agent-drafts",
    requests: "kh.wf.requests",
    managerDrafts: "kh.wf.manager-drafts",
    audit: "kh.wf.audit",
  },
  read(key, fallback) {
    if (HierarchyManager.persisted) return HierarchyManager.readWorkflow(key, fallback);
    try {
      const value = window.localStorage.getItem(key);
      return value == null ? fallback : JSON.parse(value);
    } catch {
      return fallback;
    }
  },
  write(key, value) {
    if (HierarchyManager.persisted) {
      try { HierarchyManager.writeWorkflow(key, value); }
      catch (error) { showToast(error.message); throw error; }
      return;
    }
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
};

function wfCounterKey(kind) {
  return kind === "AD" ? "ad" : kind === "REQ" ? "req" : kind === "MD" ? "md" : kind === "SB" ? "sb" : "req";
}

function nextWorkflowId(kind) {
  const counts = WorkflowStorage.read(WorkflowStorage.KEYS.counters, { ad: 0, req: 0, md: 0, sb: 0 });
  const key = wfCounterKey(kind);
  counts[key] = (counts[key] || 0) + 1;
  WorkflowStorage.write(WorkflowStorage.KEYS.counters, counts);
  return `${kind}-${String(counts[key]).padStart(4, "0")}`;
}

function workflowUuid() {
  return "wf-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
}

function wfNow() {
  return new Date().toISOString();
}

function wfDisplayTime(iso) {
  try {
    const d = new Date(iso);
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getDate()} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][d.getMonth()]} ${d.getFullYear()}, ${pad(d.getHours())}:${pad(d.getMinutes())} GST`;
  } catch {
    return iso;
  }
}

var AgentDraftRepository = {
  loadAll() { return WorkflowStorage.read(WorkflowStorage.KEYS.agentDrafts, []); },
  saveAll(list) { WorkflowStorage.write(WorkflowStorage.KEYS.agentDrafts, list); },
  findById(id) { return this.loadAll().find((d) => d.id === id) || null; },
  insert(draft) {
    const list = this.loadAll();
    list.push(draft);
    this.saveAll(list);
    return draft;
  },
  update(draft) {
    const list = this.loadAll();
    const idx = list.findIndex((d) => d.id === draft.id);
    if (idx >= 0) list[idx] = draft;
    this.saveAll(list);
    return draft;
  },
  deleteById(id) {
    const list = this.loadAll().filter((d) => d.id !== id);
    this.saveAll(list);
  },
};

var RequestRepository = {
  loadAll() { return WorkflowStorage.read(WorkflowStorage.KEYS.requests, []); },
  saveAll(list) { WorkflowStorage.write(WorkflowStorage.KEYS.requests, list); },
  findById(id) { return this.loadAll().find((r) => r.id === id) || null; },
  insert(request) {
    const list = this.loadAll();
    list.push(request);
    this.saveAll(list);
    return request;
  },
  update(request) {
    const list = this.loadAll();
    const idx = list.findIndex((r) => r.id === request.id);
    if (idx >= 0) list[idx] = request;
    this.saveAll(list);
    return request;
  },
  deleteById(id) {
    const list = this.loadAll().filter((r) => r.id !== id);
    this.saveAll(list);
  },
};

var ManagerDraftRepository = {
  loadAll() { return WorkflowStorage.read(WorkflowStorage.KEYS.managerDrafts, []); },
  saveAll(list) { WorkflowStorage.write(WorkflowStorage.KEYS.managerDrafts, list); },
  findById(id) { return this.loadAll().find((d) => d.id === id) || null; },
  insert(draft) {
    const list = this.loadAll();
    list.push(draft);
    this.saveAll(list);
    return draft;
  },
  update(draft) {
    const list = this.loadAll();
    const idx = list.findIndex((d) => d.id === draft.id);
    if (idx >= 0) list[idx] = draft;
    this.saveAll(list);
    return draft;
  },
  deleteById(id) {
    const list = this.loadAll().filter((d) => d.id !== id);
    this.saveAll(list);
  },
};

var AuditRepository = {
  loadAll() { return WorkflowStorage.read(WorkflowStorage.KEYS.audit, []); },
  saveAll(list) { WorkflowStorage.write(WorkflowStorage.KEYS.audit, list); },
  record(event) {
    const list = this.loadAll();
    list.push({ id: "EVT-" + String(list.length + 1).padStart(4, "0"), ...event, timestamp: event.timestamp || wfNow() });
    this.saveAll(list);
  },
};

// Initialize wfState
wfState = {
  step: "setup",
  type: "new",
  mode: "create",
  draft: null,
  currentCardIndex: 0,
  currentCardId: null,
  list: [],
  statusFilter: "all",
  searchQuery: "",
  targetCard: null,
  selectedSections: new Set(),
  sectionDrafts: {},
  updateOrigin: null,
  updateComposing: false,
  relatedSetupSuggestions: [],
  flowSelectedNodeId: null,
  currentFlowForBake: null,
  lastFlowBaseOffsets: null,
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

function loadSavedCards() {
  try {
    const stored = JSON.parse(window.sessionStorage.getItem(SAVED_CARDS_STORAGE_KEY) || "[]");
    return Array.isArray(stored)
      ? stored.filter((card, index) => card && card.ref && stored.findIndex((item) => item && item.ref === card.ref) === index)
      : [];
  } catch {
    return [];
  }
}

function persistSavedCards() {
  try {
    window.sessionStorage.setItem(SAVED_CARDS_STORAGE_KEY, JSON.stringify(savedCards));
  } catch {}
}

function escapeHtml(value) {
  return String(value).replace(/[&<>'"]/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "'": "&#39;",
    '"': "&quot;",
  }[character]));
}

function cardsForNode(nodeId) {
  if (nodeId === "root") return cards.slice();
  const found = findNode(hierarchy, nodeId, []);
  if (!found) return [];
  const segments = found.path.filter((node) => node.id !== "root").map((node) => normalize(node.name));
  return cards.filter((card) => {
    const cardSegments = card.path.split("/").map((segment) => normalize(segment.trim())).filter(Boolean);
    return segments.every((segment, index) => segment === cardSegments[index]);
  });
}

function directCardsForNode(nodeId) {
  if (nodeId === "root") return [];
  const found = findNode(hierarchy, nodeId, []);
  if (!found) return [];
  const segments = found.path.filter((node) => node.id !== "root").map((node) => normalize(node.name));
  return cards.filter((card) => {
    const cardSegments = card.path.split("/").map((segment) => normalize(segment.trim())).filter(Boolean);
    return cardSegments.length === segments.length && cardSegments.every((segment, index) => segment === segments[index]);
  });
}

function derivedCounts(node) {
  const topics = (node.children || []).length;
  const directCards = directCardsForNode(node.id).length;
  const branchCards = node.simCards ? node.simCards.length : cardsForNode(node.id).length;
  return { topics, directCards, branchCards };
}

function agentVisibleChildren(node) {
  if (node.simulated) return node.children || [];
  return (node.children || []).filter((child) => cardsForNode(child.id).length > 0);
}

// The Orbit and every Agent-facing selector must use this published, card-backed
// hierarchy view rather than the complete Manager Tree.
function getAgentVisibleHierarchy() {
  return agentVisibleChildren(hierarchy);
}

function getAgentVisibleChildren(nodeId = "root") {
  if (nodeId === "root") return getAgentVisibleHierarchy();
  const found = findNode(hierarchy, nodeId, []);
  return found ? agentVisibleChildren(found.node) : [];
}

function orbitCountSummary(node) {
  const branchCards = node.simCards ? node.simCards.length : cardsForNode(node.id).length;
  const topics = agentVisibleChildren(node).length;
  if (node.id === "root") return `${topics} relationships · ${branchCards} cards`;
  if (topics) return `${topics} topic${topics === 1 ? "" : "s"} · ${branchCards} card${branchCards === 1 ? "" : "s"} below`;
  return `${branchCards} card${branchCards === 1 ? "" : "s"} below`;
}

function orbitLabel(node) {
  return node.orbitLabel || node.name;
}

function orbitWordLines(text) {
  return escapeHtml(text).split(/\s+/).filter(Boolean).join("<br>");
}

function orbitSummaryLines(text) {
  return escapeHtml(text).split("·").map((s) => s.trim()).filter(Boolean).join("<br>");
}

function nodeCards(node) {
  if (node.simCards) return node.simCards;
  return directCardsForNode(node.id);
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

const managerViews = new Set(["manager", "intake", "drafts", "editor", "requests", "published", "tree"]);

function updateWorkspaceChrome() {
  const agentWorkspace = currentWorkspace === "agent";
  document.body.classList.toggle("workspace-agent", agentWorkspace);
  document.body.classList.toggle("workspace-manager", !agentWorkspace);
  $$(".workspace-switch-button").forEach((button) => {
    const active = button.dataset.workspace === currentWorkspace;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.disabled = !authorizedManager && button.dataset.workspace === "manager";
    if (!authorizedManager && button.dataset.workspace === "manager") {
      button.title = "Manager View is unavailable in this prototype session";
    }
  });
}

function activateView(viewName) {
  if (managerViews.has(viewName) && viewName !== "tree" && currentWorkspace !== "manager") {
    showToast("Switch to Manager View to open this workspace");
    return;
  }
  if (viewName !== "review") restoreCurrentInfoFromReview();
  $$("[data-view-panel]").forEach((panel) => {
    const active = panel.dataset.viewPanel === viewName;
    panel.hidden = !active;
    panel.classList.toggle("is-active", active);
  });
  $$(".nav-button").forEach((button) => button.classList.toggle("is-active", button.dataset.view === viewName));
  $("#orbitControlBar").hidden = viewName !== "home";
  $("#sideNav").classList.remove("is-open");
  $("#menuButton").setAttribute("aria-expanded", "false");
  if (viewName === "home") showOrbitState();
  if (viewName === "ai") openAiAssistantView();
  if (viewName === "tree") renderTree();
  if (viewName === "requests") renderManagerRequests();
  if (viewName === "drafts") renderManagerDrafts();
  if (viewName === "pending") renderPendingRequests();
  if (viewName === "agentdrafts") renderAgentDrafts();
  if (viewName === "editor") renderManagerDraftEditor();
  updateCardBackControls();
}

function setWorkspace(workspace) {
  if (workspace === "manager" && !authorizedManager) {
    showToast("Manager View is unavailable in this prototype session");
    return;
  }
  currentWorkspace = workspace;
  updateWorkspaceChrome();
  if (workspace === "agent") {
    activateView("home");
    showToast("Agent Page");
  } else {
    activateView("manager");
    showToast("Manager View");
  }
}

function openSubmit(mode = "new", cardRef = "", target = "whole", origin = null) {
  const resolvedOrigin = origin
    ? { ref: cardRef, target, card: origin.card, section: origin.section }
    : cardRef && target
      ? { ref: cardRef, target, card: null, section: null }
      : null;
  openAgentWorkflow(mode === "update" ? "update" : "new", resolvedOrigin);
}

function openUpdateRequest(cardRef, target, originCard, originSection) {
  openAgentWorkflow("update", { ref: cardRef, target, card: originCard, section: originSection });
}


const ORBIT_CENTER_SIZE = 220;
const ORBIT_NODE_SIZE = 152;
const ORBIT_GAP = 22;
let expandedOrbitOpen = false;

function orbitHostRoot() {
  return expandedOrbitOpen ? $("#orbitExpandedOverlay") : $("#orbitState");
}

function orbitHostKind() {
  return expandedOrbitOpen ? "expanded" : "panel";
}

function orbitScope(root) {
  const scope = {};
  $$("[data-orbit-role]", root).forEach((element) => { scope[element.dataset.orbitRole] = element; });
  return scope;
}

function orbitControlScope(root) {
  const scope = orbitScope(root);
  if (orbitHostKind() !== "panel") return scope;
  scope.back = $("#orbitBack");
  scope.reset = $("#orbitReset");
  scope.pager = $("#orbitPager");
  scope.pagerInfo = $("#orbitPagerInfo");
  scope.pagerPrev = $("#orbitPagerPrev");
  scope.pagerNext = $("#orbitPagerNext");
  return scope;
}

function orbitChildRadius(count, centerSize = ORBIT_CENTER_SIZE, nodeSize = ORBIT_NODE_SIZE, gap = ORBIT_GAP) {
  const minClear = centerSize / 2 + nodeSize / 2 + gap;
  if (count <= 2) return minClear;
  const chord = nodeSize + gap;
  return Math.max(minClear, chord / (2 * Math.sin(Math.PI / count)));
}

function getNodePosition(index, count, radius, width, height) {
  let angle;
  if (count === 1) angle = 0;
  else if (count === 2) angle = index === 0 ? Math.PI : 0;
  else angle = -Math.PI / 2 + (Math.PI * 2 * index) / count;
  return {
    x: width / 2 + Math.cos(angle) * radius,
    y: height / 2 + Math.sin(angle) * radius,
  };
}

// ===== Orbit Hierarchy Selector & Keywords =====
function getAllKeywordsForNode(nodeId) {
  const found = findNode(hierarchy, nodeId, []);
  if (!found) return [];
  const cardsHere = nodeCards(found.node);
  const keywords = new Set();
  cardsHere.forEach((card) => {
    (card.keywords || []).forEach((kw) => keywords.add(kw));
  });
  return Array.from(keywords).sort();
}

function populateSectorDropdown() {
  const select = $("#orbitSectorSelect");
  if (!select) return;
  const sectors = hierarchy.children || [];
  select.innerHTML = `<option value="">Sector</option>` + sectors.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");
}

function populateCategoryDropdown(sectorId) {
  const select = $("#orbitCategorySelect");
  const sep = $("#orbitCategorySep");
  if (!select) return;
  const sectors = getAgentVisibleChildren(sectorId);
  select.innerHTML = `<option value="">Category</option>` + sectors.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");
  select.hidden = false;
  if (sep) sep.hidden = false;
}

function populateTopicDropdown(categoryId) {
  const select = $("#orbitTopicSelect");
  const sep = $("#orbitTopicSep");
  if (!select) return;
  const topics = getAgentVisibleChildren(categoryId);
  select.innerHTML = `<option value="">Topic</option>` + topics.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");
  select.hidden = false;
  if (sep) sep.hidden = false;
}

function populateSubtopicDropdown(topicId) {
  const select = $("#orbitSubtopicSelect");
  const sep = $("#orbitSubtopicSep");
  if (!select) return;
  const subtopics = getAgentVisibleChildren(topicId);
  select.innerHTML = `<option value="">Subtopic</option>` + subtopics.map((s) => `<option value="${s.id}">${escapeHtml(s.name)}</option>`).join("");
  select.hidden = false;
  if (sep) sep.hidden = false;
}

function childCountOf(nodeId) {
  return getAgentVisibleChildren(nodeId).length;
}

const ORBIT_LEVEL_LABELS = {
  orbitCategorySelect: "Category",
  orbitTopicSelect: "Topic",
  orbitSubtopicSelect: "Subtopic",
};

function resetDropdownsFrom(level) {
  const levels = ["orbitCategorySelect", "orbitTopicSelect", "orbitSubtopicSelect"];
  const seps = { orbitCategorySelect: "orbitCategorySep", orbitTopicSelect: "orbitTopicSep", orbitSubtopicSelect: "orbitSubtopicSep" };
  const startIndex = levels.indexOf(level);
  for (let i = startIndex; i < levels.length; i++) {
    const select = $(`#${levels[i]}`);
    const sep = $(`#${seps[levels[i]]}`);
    if (select) {
      select.value = "";
      select.innerHTML = `<option value="">${ORBIT_LEVEL_LABELS[levels[i]]}</option>`;
      select.hidden = true;
    }
    if (sep) sep.hidden = true;
  }
}

function updateOrbitPathFromSelection() {
  const sectorId = $("#orbitSectorSelect")?.value;
  const categoryId = $("#orbitCategorySelect")?.value;
  const topicId = $("#orbitTopicSelect")?.value;
  const subtopicId = $("#orbitSubtopicSelect")?.value;
  let node = hierarchy;
  if (sectorId) {
    const found = findNode(hierarchy, sectorId, []);
    if (found) node = found.node;
  }
  if (categoryId) {
    const found = findNode(node, categoryId, []);
    if (found) node = found.node;
  }
  if (topicId) {
    const found = findNode(node, topicId, []);
    if (found) node = found.node;
  }
  if (subtopicId) {
    const found = findNode(node, subtopicId, []);
    if (found) node = found.node;
  }
  currentOrbitNode = node;
  orbitPath = findNode(hierarchy, node.id, [])?.path || [hierarchy];
  orbitPage = 0;
  topicPage = 0;
  topicQuery = "";
  orbitSelectedKeywords.clear();
  renderOrbitKeywordChips();
  if ($("#searchInput").value.trim()) runSearch($("#searchInput").value);
  else showOrbitState();
}

function syncHierarchySelectsFromOrbit() {
  const sector = $("#orbitSectorSelect");
  const category = $("#orbitCategorySelect");
  const topic = $("#orbitTopicSelect");
  const subtopic = $("#orbitSubtopicSelect");
  if (!sector || !category || !topic || !subtopic) return;
  const ids = orbitPath.filter((n) => n.id !== "root").map((n) => n.id);

  sector.value = ids[0] || "";

  if (ids[0] && getAgentVisibleChildren(ids[0]).length > 0) {
    populateCategoryDropdown(ids[0]);
    category.value = ids[1] || "";
  } else {
    resetDropdownsFrom("orbitCategorySelect");
    category.value = "";
  }

  if (ids[1] && getAgentVisibleChildren(ids[1]).length > 0) {
    populateTopicDropdown(ids[1]);
    topic.value = ids[2] || "";
  } else {
    resetDropdownsFrom("orbitTopicSelect");
    topic.value = "";
  }

  if (ids[2] && getAgentVisibleChildren(ids[2]).length > 0) {
    populateSubtopicDropdown(ids[2]);
    subtopic.value = ids[3] || "";
  } else {
    resetDropdownsFrom("orbitSubtopicSelect");
    subtopic.value = "";
  }
}

function renderOrbitKeywordChips() {
  const section = $("#orbitKeywordsSection");
  const chipsHost = $("#orbitKeywordChips");
  const toggle = $("#orbitKeywordToggle");
  if (!chipsHost || !toggle) return;
  const keywords = getAllKeywordsForNode(currentOrbitNode.id);
  if (keywords.length === 0) {
    toggle.hidden = true;
    chipsHost.hidden = true;
    chipsHost.innerHTML = "";
    if (section) section.hidden = true;
    return;
  }
  if (section) section.hidden = false;
  toggle.hidden = false;
  chipsHost.hidden = !orbitKeywordSectionOpen;
  chipsHost.innerHTML = keywords.map((kw) => `<button type="button" class="keyword-chip${orbitSelectedKeywords.has(kw) ? " is-selected" : ""}" data-orbit-kw="${escapeHtml(kw)}">${escapeHtml(kw)}</button>`).join("");
}

function bindOrbitHierarchySelectors() {
  const sectorSelect = $("#orbitSectorSelect");
  const categorySelect = $("#orbitCategorySelect");
  const topicSelect = $("#orbitTopicSelect");
  const subtopicSelect = $("#orbitSubtopicSelect");
  const toggle = $("#orbitKeywordToggle");
  if (sectorSelect) {
    sectorSelect.addEventListener("change", () => {
      resetDropdownsFrom("orbitCategorySelect");
      if (sectorSelect.value && childCountOf(sectorSelect.value) > 0) {
        populateCategoryDropdown(sectorSelect.value);
      }
      updateOrbitPathFromSelection();
    });
  }
  if (categorySelect) {
    categorySelect.addEventListener("change", () => {
      resetDropdownsFrom("orbitTopicSelect");
      if (categorySelect.value && childCountOf(categorySelect.value) > 0) {
        populateTopicDropdown(categorySelect.value);
      }
      updateOrbitPathFromSelection();
    });
  }
  if (topicSelect) {
    topicSelect.addEventListener("change", () => {
      resetDropdownsFrom("orbitSubtopicSelect");
      if (topicSelect.value && childCountOf(topicSelect.value) > 0) {
        populateSubtopicDropdown(topicSelect.value);
      }
      updateOrbitPathFromSelection();
    });
  }
  if (subtopicSelect) {
    subtopicSelect.addEventListener("change", () => {
      updateOrbitPathFromSelection();
    });
  }
  if (toggle) {
    toggle.addEventListener("click", () => {
      orbitKeywordSectionOpen = !orbitKeywordSectionOpen;
      toggle.setAttribute("aria-expanded", orbitKeywordSectionOpen);
      const chipsHost = $("#orbitKeywordChips");
      if (chipsHost) chipsHost.hidden = !orbitKeywordSectionOpen;
    });
  }
  const chipsHost = $("#orbitKeywordChips");
  if (chipsHost) {
    chipsHost.addEventListener("click", (e) => {
      const chip = e.target.closest(".keyword-chip");
      if (!chip) return;
      const kw = chip.dataset.orbitKw;
      if (orbitSelectedKeywords.has(kw)) orbitSelectedKeywords.delete(kw);
      else orbitSelectedKeywords.add(kw);
      renderOrbitKeywordChips();
      runOrbitKeywordSearch();
    });
  }
}

function runOrbitKeywordSearch() {
  if (!orbitSelectedKeywords.size) return;
  const query = Array.from(orbitSelectedKeywords).join(" ");
  runSearch(query);
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function orbitLabelFits(label, size) {
  if (typeof document === "undefined") return true;
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return true;
  const inner = size * 0.62;
  probe.font = "700 11px sans-serif";
  const width = probe.measureText(label).width;
  return Math.ceil(width / inner) <= 2;
}

const ORBIT_PAGE_SIZE = 8;

function renderPager(children) {
  const scope = orbitControlScope(orbitHostRoot());
  const pager = scope.pager;
  if ((children || []).length <= ORBIT_PAGE_SIZE) {
    pager.hidden = true;
    return;
  }
  const totalPages = Math.ceil(children.length / ORBIT_PAGE_SIZE);
  orbitPage = clamp(orbitPage, 0, totalPages - 1);
  const start = orbitPage * ORBIT_PAGE_SIZE;
  const end = Math.min(start + ORBIT_PAGE_SIZE, children.length);
  scope.pagerInfo.textContent = `${start + 1}–${end} of ${children.length}`;
  pager.hidden = false;
}

function recentreTo(nodeId) {
  const found = findNode(hierarchy, nodeId, []);
  if (!found) return;
  currentOrbitNode = found.node;
  orbitPath = found.path;
  orbitPage = 0;
  renderOrbit();
}

function renderOrbit() {
  updateSearchScopeLabel();
  const query = $("#searchInput").value.trim();
  if (query && (agentSearchActive || currentOrbitNode.id !== lastSearchScopeId)) {
    runSearch(query);
    if (!expandedOrbitOpen) return;
  } else if (!query) lastSearchScopeId = currentOrbitNode.id;
  const root = orbitHostRoot();
  const scope = orbitControlScope(root);
  const orbit = scope.orbit;
  const children = agentVisibleChildren(currentOrbitNode);
  const terminalMode = children.length === 0;

  orbit.hidden = terminalMode;
  scope.terminal.hidden = !terminalMode;
  const terminal = scope.terminal;

  if (terminalMode) {
    renderTerminalState(root, terminal);
    return;
  }

  const heading = root.querySelector(".panel-heading");
  const help = scope.help;
  const fixedHeight = (heading ? heading.offsetHeight : 0) + (help ? help.offsetHeight : 0) + 18;

  const totalPages = Math.ceil(children.length / ORBIT_PAGE_SIZE);
  orbitPage = clamp(orbitPage, 0, totalPages - 1);
  const start = orbitPage * ORBIT_PAGE_SIZE;
  const pageChildren = children.slice(start, start + ORBIT_PAGE_SIZE);

const expanded = orbitHostKind() === "expanded";
  let orbitScale = expanded ? 1.6 : 1;
  let centerSize = Math.round(ORBIT_CENTER_SIZE * orbitScale);
  let nodeSize = Math.round(ORBIT_NODE_SIZE * orbitScale);
  let gap = Math.round(ORBIT_GAP * orbitScale);
  if (!expanded) {
    const initialRadius = orbitChildRadius(pageChildren.length, centerSize, nodeSize, gap);
    const requiredWidth = 2 * initialRadius + nodeSize + 28;
    const availableWidth = orbit.clientWidth || 1020;
    const compactScale = clamp(availableWidth / requiredWidth, 0.6, 1);
    orbitScale *= compactScale;
    centerSize = Math.round(ORBIT_CENTER_SIZE * orbitScale);
    nodeSize = Math.round(ORBIT_NODE_SIZE * orbitScale);
    gap = Math.round(ORBIT_GAP * orbitScale);
  }
const minimumRadius = orbitChildRadius(pageChildren.length, centerSize, nodeSize, gap);
  const fitHeight = 2 * minimumRadius + nodeSize + 28;
const hostMax = expanded ? 1280 : 1080;
  const hostMin = expanded ? 780 : 600;
  const targetHeight = clamp((root.clientHeight || 700) - fixedHeight, Math.min(fitHeight, hostMin), hostMax);

  const width = orbit.clientWidth || 1020;
  const height = orbit.clientHeight || targetHeight;
  const canvasSize = Math.min(width, height);

  let layoutScale = 1;
  const neededSpan = minimumRadius + nodeSize / 2 + 30;
  const availableSpan = canvasSize / 2;
  if (neededSpan > availableSpan) layoutScale = Math.max(0.45, availableSpan / neededSpan);
  if (layoutScale !== 1) {
    centerSize = Math.round(centerSize * layoutScale);
    nodeSize = Math.round(nodeSize * layoutScale);
    gap = Math.round(gap * layoutScale);
  }
  const finalMinRadius = orbitChildRadius(pageChildren.length, centerSize, nodeSize, gap);
  const fitLimit = Math.max(canvasSize / 2 - nodeSize / 2 - 30, 40);
  const radius = Math.min(Math.max(finalMinRadius, canvasSize * 0.31), fitLimit);

  const center = scope.center;
  center.innerHTML = `<span class="orbit-center-text"><strong>${orbitWordLines(orbitLabel(currentOrbitNode))}</strong><small>${orbitSummaryLines(orbitCountSummary(currentOrbitNode))}</small></span>`;
  const direct = directCardsForNode(currentOrbitNode.id);
  if (direct.length) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "text-button orbit-direct-cards";
    button.textContent = `View ${direct.length} cards at this location`;
    button.addEventListener("click", () => {
      if (expandedOrbitOpen) closeExpandedOrbit();
      showOrbitCardList(direct);
    });
    center.appendChild(button);
  }

  const atRoot = currentOrbitNode.id === "root";
  scope.back.hidden = false;
  scope.back.disabled = atRoot;
  scope.back.title = atRoot ? "You are at the Knowledge Hub root" : "Back one level";

  orbit.style.setProperty("--orbit-center-size", `${centerSize}px`);
  orbit.style.setProperty("--orbit-node-size", `${nodeSize}px`);
  orbit.style.setProperty("--orbit-child-radius", `${radius}px`);

  const ringSize = (size) => Math.min(canvasSize - 20, size);
  orbit.style.setProperty("--ring-a", `${ringSize(Math.max(radius * 2 + 20, canvasSize * 0.48))}px`);
  orbit.style.setProperty("--ring-b", `${ringSize(Math.max(radius * 2 + nodeSize + 28, canvasSize * 0.68))}px`);
  orbit.style.setProperty("--ring-c", `${ringSize(Math.max(radius * 2 + nodeSize * 2 + 36, canvasSize * 0.9))}px`);

  const nodesHost = scope.nodes;
  nodesHost.innerHTML = "";

  pageChildren.forEach((child, index) => {
    const pos = getNodePosition(index, Math.max(pageChildren.length, 1), radius, width, height);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "orbit-node";
    button.style.left = `${pos.x}px`;
    button.style.top = `${pos.y}px`;
    button.style.transform = "translate(-50%, -50%)";
    const label = orbitLabel(child);
    const summary = orbitCountSummary(child);
    button.innerHTML = `<span class="orbit-node-text"><strong>${orbitWordLines(label)}</strong><small>${orbitSummaryLines(summary)}</small></span>`;
    button.setAttribute("aria-label", `Open ${child.name}. ${summary}`);
    button.title = child.name;
    button.addEventListener("click", () => {
      currentOrbitNode = child;
      orbitPath.push(child);
      orbitPage = 0;
      renderOrbit();
    });
    nodesHost.appendChild(button);
  });

  renderPager(children);
  syncHierarchySelectsFromOrbit();
  renderOrbitKeywordChips();
}

function renderTerminalState(state, terminal) {
  const scope = orbitControlScope(state);
  syncHierarchySelectsFromOrbit();
  renderOrbitKeywordChips();
  const atRoot = currentOrbitNode.id === "root";
  scope.back.hidden = false;
  scope.back.disabled = atRoot;
  scope.back.title = atRoot ? "You are at the Knowledge Hub root" : "Back one level";
  const cardsHere = nodeCards(currentOrbitNode);

  if (cardsHere.length) {
    if (orbitHostKind() === "expanded") {
      terminal.innerHTML = `
        <div class="orbit-fs-cards">
          <div class="orbit-fs-cards-head">
            <span class="eyebrow">Topic knowledge</span>
            <h3>${escapeHtml(currentOrbitNode.name)}</h3>
            <p>${cardsHere.length} approved card${cardsHere.length === 1 ? "" : "s"} below - open a card to leave the expanded orbit.</p>
            <button class="button button-quiet" type="button" data-terminal-back>← Back one level</button>
          </div>
          ${cardsHere.map((card) => `<article class="knowledge-card" data-card-ref="${escapeHtml(card.ref)}">${cardViewHtml(card, null)}<div class="orbit-fs-card-open"><button class="button button-primary" type="button" data-open-card="${escapeHtml(card.ref)}" data-card-origin="orbit">Open card</button></div></article>`).join("")}
        </div>`;
      const back = terminal.querySelector("[data-terminal-back]");
      if (back) back.addEventListener("click", () => {
        if (orbitPath.length < 2) return;
        orbitPath.pop();
        currentOrbitNode = orbitPath[orbitPath.length - 1];
        orbitPage = 0;
        renderOrbit();
      });
      return;
    }
    showOrbitCardList(cardsHere);
    return;
  }
  if (cardsHere.length === 0) {
    terminal.innerHTML = `
      <div class="orbit-terminal">
        <span class="eyebrow">Topic knowledge</span>
        <h3>${escapeHtml(currentOrbitNode.name)}</h3>
        <p>No approved knowledge is currently linked to this topic.</p>
        <button class="button button-quiet" type="button" data-terminal-back>← Back one level</button>
      </div>`;
    bindTerminalState(state);
    return;
  }
}

function bindTerminalState(root) {
  const scope = orbitScope(root);
  const terminal = scope.terminal;
  $$(`[data-open-card]`, terminal).forEach((button) => button.addEventListener("click", openCard));
  const back = terminal.querySelector("[data-terminal-back]");
  if (back) back.addEventListener("click", () => {
    if (orbitPath.length < 2) return;
    orbitPath.pop();
    currentOrbitNode = orbitPath[orbitPath.length - 1];
    orbitPage = 0;
    renderOrbit();
  });
  const search = terminal.querySelector("[data-topic-search]");
  if (search) search.addEventListener("input", (event) => { topicQuery = event.target.value; topicPage = 0; renderOrbit(); });
  const prev = terminal.querySelector("[data-topic-pager-prev]");
  const next = terminal.querySelector("[data-topic-pager-next]");
  if (prev) prev.addEventListener("click", () => { topicPage--; renderOrbit(); });
  if (next) next.addEventListener("click", () => { topicPage++; renderOrbit(); });
}

function openExpandedOrbit() {
  if (expandedOrbitOpen) return;
  expandedOrbitOpen = true;
  $("#orbitExpandedOverlay").hidden = false;
  window.requestAnimationFrame(renderOrbit);
}

function closeExpandedOrbit(render = false) {
  if (!expandedOrbitOpen) return;
  expandedOrbitOpen = false;
  $("#orbitExpandedOverlay").hidden = true;
  if (render) window.requestAnimationFrame(renderOrbit);
}

let currentOrbitCardList = [];

function showOrbitCardList(cards) {
  currentOrbitCardList = cards.slice();
  const host = $("#orbitCardListHost");
  host.innerHTML = cards.map((card) => `<article class="knowledge-card" data-card-ref="${escapeHtml(card.ref)}">${cardViewHtml(card, null)}</article>`).join("");
  $("#orbitState").hidden = true;
  $("#resultsState").hidden = true;
  $("#cardState").hidden = true;
  $("#orbitCardList").hidden = false;
  $("#orbitCardList").scrollTop = 0;
  $("#orbitControlBar").hidden = false;
  $("#orbitPager").hidden = true;
  updateCardBackControls();
}

function openListedCard(card, section = null) {
  cardReturnPath = orbitPath.slice(0, -1);
  cardOrigin = "topic";
  renderKnowledgeCard(card, section);
  $("#orbitState").hidden = true;
  $("#resultsState").hidden = true;
  $("#orbitCardList").hidden = true;
  $("#cardState").hidden = false;
  $("#cardState").scrollTop = 0;
  $("#orbitControlBar").hidden = false;
  $("#orbitPager").hidden = true;
  updateCardBackControls();
}

function showOrbitState() {
  agentSearchActive = false;
  $("#orbitState").hidden = false;
  $("#resultsState").hidden = true;
  $("#cardState").hidden = true;
  $("#orbitCardList").hidden = true;
  $("#orbitControlBar").hidden = false;
  updateCardBackControls();
  window.requestAnimationFrame(renderOrbit);
}

function returnToMainOrbit() {
  currentOrbitNode = hierarchy;
  orbitPath = [hierarchy];
  orbitPage = 0;
  topicPage = 0;
  topicQuery = "";
  cardReturnPath = [];
  activateView("home");
}

function updateCardBackControls() {
  const back = $("#headerCardBack");
  const home = $("[data-view-panel=home]");
  if (!back || !home) return;
  back.hidden = currentWorkspace !== "agent" || home.hidden || $("#cardState").hidden;
}

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function resultItemHtml(card) {
  return `
    <article class="result-item ${card.match.type === "direct" ? "exact" : ""}">
      <span class="result-ref">${escapeHtml(card.ref)}</span>
      <div class="result-body">
        <div class="result-title-row"><strong>${escapeHtml(card.title)}</strong><span class="result-version">Version ${card.version || 1}</span></div>
        <p class="result-path">${escapeHtml(card.path)}</p>
        <p class="result-summary">${escapeHtml(card.summary)}</p>
        ${card.keywords && card.keywords.length ? `<div class="result-keywords">${card.keywords.map((keyword) => `<span>${escapeHtml(keyword)}</span>`).join("")}</div>` : ""}
        ${card.match.type === "related" && card.match.reason ? `<p class="result-match">Matched: ${escapeHtml(card.match.reason)}</p>` : ""}
      </div>
      <button class="button result-open" type="button" data-open-card="${escapeHtml(card.ref)}" data-card-origin="search">Open</button>
    </article>`;
}

function currentSelectionScope() {
  if (currentOrbitNode.id === "root") return null;
  const found = findNode(hierarchy, currentOrbitNode.id, []);
  return { id: currentOrbitNode.id, label: found ? found.path.filter((n) => n.id !== "root").map((n) => n.name).join(" / ") : currentOrbitNode.name };
}

function updateSearchScopeLabel() {
  const scope = currentSelectionScope();
  $("#searchScopeLabel").textContent = scope?.label || "All Knowledge";
  $("#resetSearchScope").hidden = !scope;
  $("#orbitBack").hidden = false;
  $("#orbitBack").disabled = !scope;
}

function resetSearchScope() {
  currentOrbitNode = hierarchy;
  orbitPath = [hierarchy];
  orbitPage = 0;
  orbitSelectedKeywords.clear();
  syncHierarchySelectsFromOrbit();
  updateSearchScopeLabel();
  runSearch($("#searchInput").value);
}

function runSearch(query, opts = {}) {
  clearTimeout(searchDebounce);
  if (opts.unscoped) { currentOrbitNode = hierarchy; orbitPath = [hierarchy]; }
  syncHierarchySelectsFromOrbit();
  updateSearchScopeLabel();
  lastSearch = query.trim();
  if ($("#searchInput").value !== query) $("#searchInput").value = query;
  lastSearchScopeId = currentOrbitNode.id;
  if (!lastSearch) { showOrbitState(); return; }
  agentSearchActive = true;
  cardReturnPath = [];
  const scope = currentSelectionScope();
  let scopeHtml = "";
  if (scope) {
    scopeHtml = ` in <strong>${escapeHtml(scope.label)}</strong>`;
  }
  const ranked = KnowledgeSearch.search({ query, scopeHierarchyNodeId: currentOrbitNode.id, cards }).map((r) => ({ ...r.card, score: r.score, match: r.match }));
  $("#orbitState").hidden = true;
  $("#cardState").hidden = true;
  $("#orbitCardList").hidden = true;
  $("#resultsState").hidden = false;
  $("#orbitControlBar").hidden = false;
  $("#orbitPager").hidden = true;
  const exact = ranked.filter((card) => card.match.type === "direct");
  const related = ranked.filter((card) => card.match.type === "related");
  $("#resultsSummary").innerHTML = `Results for <strong>“${escapeHtml(query)}”</strong>${scopeHtml}${ranked.length ? ` · ${ranked.length} approved result${ranked.length === 1 ? "" : "s"}` : ""}`;
  const host = $("#resultsList");
  if (!ranked.length) {
    const q = escapeHtml(query);
    host.innerHTML = (scope
      ? `<p class="empty-state">No approved card found for "${q}" in <strong>${escapeHtml(scope.label)}</strong>. Try another keyword or clear the filter.</p>`
      : `<p class="empty-state">No approved card found for "${q}". Try a card reference, insurer, topic, path, or approved keyword.</p>`)
      + `<div class="wf-match-box" style="margin-top:10px"><strong>Agentic next step</strong><small>No relevant approved card was found. You can request a new card or submit an update from the workspace.</small><div class="action-row" style="justify-content:flex-start;margin-top:8px;flex-wrap:wrap">${scope ? '<button class="button" id="clearScopeSearch" type="button">Search the entire hub</button>' : ''}<button class="button button-primary" id="noResultRequestCard" type="button">Request / submit a card</button></div></div>`;
    const clearBtn = $("#clearScopeSearch");
    if (clearBtn) clearBtn.addEventListener("click", resetSearchScope);
    const reqBtn = $("#noResultRequestCard");
    if (reqBtn) reqBtn.addEventListener("click", () => { activateView("agentrequest"); const t = $("#requestTitle"); if (t && !t.value) t.value = query; const d = $("#requestDetails"); if (d && !d.value) d.value = `Request created from search (no matching card found): ${query}`; showToast("No matching card found. You can submit a request here."); });
    return;
  }
  const top = ranked[0];
  const agentAnswer = top ? `<div class="wf-match-box" style="margin:0 0 12px;border-left:4px solid #2f7d57"><strong>Agentic answer (from cards)</strong><small>Best match: <strong>${escapeHtml(top.ref || "")}</strong> - ${escapeHtml(top.title || "")}. ${escapeHtml((top.summary || "").slice(0,220))}${(top.summary||"").length>220?"...":""}</small><small>Review date: ${escapeHtml(top.reviewDate ? (typeof formatDateLabel==="function"?formatDateLabel(top.reviewDate):top.reviewDate) : "No review date set")} | Last updated/reviewed: ${escapeHtml((typeof formatDateLabel==="function"?formatDateLabel(top.lastReviewedAt || top.updatedAt || top.dateAdded || "") : (top.lastReviewedAt || top.updatedAt || top.dateAdded || "")))}</small><small style="color:var(--muted)">For full steps/flowchart details, open the card. If the process is complex, follow the card as the source of truth.</small><div class="action-row" style="justify-content:flex-start;margin-top:8px"><button class="button button-primary" type="button" data-open-card="${escapeHtml(top.ref||"")}" data-card-origin="search">Read full card</button></div></div>` : "";
  host.innerHTML = [
    agentAnswer,
    exact.length ? `<section class="results-group"><h3 class="results-head">EXACT / DIRECT MATCHES <small>· ${exact.length}</small></h3>${exact.map(resultItemHtml).join("")}</section>` : "",
    related.length ? `<section class="results-group"><h3 class="results-head">RELATED RESULTS <small>· ${related.length}</small></h3>${related.map(resultItemHtml).join("")}</section>` : "",
  ].join("");
  $$(`[data-open-card]`, host).forEach((button) => button.addEventListener("click", openCard));
}

function cardSectionBody(card, key) {
  const sections = card.sections || {};
  if (key === "table") return wfSectionTables(sections).map(tableSectionHtml).join("");
  if (key === "flow") return wfSectionFlows(sections).map(flowSectionHtml).join("");
  if (key === "attachments") return attachmentsSectionHtml(sections.attachments);
  if (key === "related") return relatedSectionHtml(sections.related);
  if (key === "glance") return glanceSectionHtml(sections.atAGlance);
  return "";
}

const sectionTargetLabels = { table: "Table", flow: "Process Flow", attachments: "Attachments", related: "Related Cards", summary: "Summary" };
function sectionUpdateAction(key, label) {
  return `<button class="section-update" type="button" data-section-update="${key}" title="Suggest an update to ${label}" aria-label="Suggest an update to ${label}">→ Suggest update</button>`;
}

function tableSectionHtml(section) {
  if (!section || !section.rows) return "";
  const rows = section.rows || [];
  return `
    <div class="section-title-row">
      <h4>${escapeHtml(section.title)}</h4>
      <div class="section-update-holder">${sectionUpdateAction("table", "Table")}</div>
    </div>
    ${rows.length ? `<label class="table-search"><span class="sr-only">Search table</span><input type="search" id="tableSearchInput" placeholder="Filter table rows·" autocomplete="off"></label>` : ""}
    <div class="table-wrap">
      <table>
        <thead><tr>${section.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr></thead>
        <tbody id="tableBody">${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>`;
}

function flowModel(section) {
  if (!section || !Array.isArray(section.path)) return null;
  return { path: section.path, branches: section.branches || {} };
}

function flowNodeButton(node) {
  return `<button class="flow-node${node.decision ? " flow-decision" : ""}" type="button" data-flow-node="${node.id}">${escapeHtml(node.title)}</button>`;
}

function flowBranchesHtml(branches) {
  return `<div class="flow-branches">${(branches || []).map((branch) => {
    const path = Array.isArray(branch.path) && branch.path.length ? branch.path : [branch];
    return `<div><span class="branch-label" data-flow-branch-node="${escapeHtml(branch.id)}">${escapeHtml(branch.label)}</span><span class="flow-arrow" aria-hidden="true">→</span>${path.map((node, index) => `${index ? '<span class="flow-arrow" aria-hidden="true">→</span>' : ""}${flowNodeButton(node)}`).join("")}</div>`;
  }).join("")}</div>`;
}

function flowPathHtml(model) {
  let html = "";
  model.path.forEach((node, index) => {
    if (index > 0) html += `<span class="flow-arrow" aria-hidden="true">→</span>`;
    html += flowNodeButton(node);
    if (model.branches[node.id] && model.branches[node.id].length) {
      html += flowBranchesHtml(model.branches[node.id]);
    }
  });
  return html;
}

function flowNodeDetailHtml() {
  return `<div class="node-detail" id="flowNodeDetail" aria-live="polite"><strong>Select a flow node</strong><span>Its short text appears here without expanding every node.</span></div>`;
}

function flowSectionHtml(section) {
  const model = flowModel(section);
  if (!model) return "";
  return `
    <div class="section-title-row">
      <h4>${escapeHtml(section.title)}</h4>
      <div class="section-update-holder">
        ${sectionUpdateAction("flow", "Process Flow")}
        <button class="text-button" type="button" data-flow-expand>Expand flow</button>
      </div>
    </div>
    <div class="flow-viewport">
      <div class="flow-canvas" aria-label="${escapeHtml(section.title)}">${flowPathHtml(model)}</div>
    </div>
    ${flowNodeDetailHtml()}`;
}

function attachmentsSectionHtml(attachments) {
  if (!attachments || !attachments.length) return "";
  return `
    <div class="section-title-row"><h4>Attachments</h4><div class="section-update-holder">${sectionUpdateAction("attachments", "Attachments")}</div></div>
    <div class="detail-body attachment-list">${attachments.map((attachment) => `
    <div><span class="file-icon">${escapeHtml(attachment.type)}</span><span><strong>${escapeHtml(attachment.name)}</strong><small>${escapeHtml(attachment.role)} · ${escapeHtml(attachment.size)} · ${escapeHtml(attachment.uploader)} · ${escapeHtml(attachment.date)}</small></span><button class="text-button" type="button" data-toast="${escapeHtml(attachment.action)}">${escapeHtml(attachment.action)}</button></div>`).join("")}</div>`;
}

function relatedSectionHtml(related) {
  if (!related || !related.length) return "";
  return `
    <div class="section-title-row"><h4>Related Cards</h4><div class="section-update-holder">${sectionUpdateAction("related", "Related Cards")}</div></div>
    <p class="results-summary-note">Manager-curated related cards. These are distinct from automatic search results.</p>
    <div class="detail-body attachment-list">${related.map((link) => `
    <div class="related-card">
      <span class="related-ref">${escapeHtml(link.ref)}</span>
      <span><strong>${escapeHtml(link.title)}</strong>${link.reason ? `<small>${escapeHtml(link.reason)}</small>` : ""}</span>
      <button class="text-button" type="button" data-open-card="${link.ref}" data-card-origin="card">Open</button>
    </div>`).join("")}</div>`;
}

function glanceSectionHtml(glance) {
  if (!glance) return "";
  return `<div class="detail-body glance-grid">
    <span><small>Effective from</small><strong>${escapeHtml(glance.effectiveFrom)}</strong></span>
    <span><small>Last reviewed</small><strong>${escapeHtml(glance.lastReviewed)}</strong></span>
    <span><small>Content</small><strong>${escapeHtml(glance.content)}</strong></span>
  </div>`;
}

function cardViewHtml(card, section = null) {
  const sections = card.sections || {};
  const controls = [
    wfSectionTables(sections).length ? ["table", `Table${wfSectionTables(sections).length > 1 ? "s (" + wfSectionTables(sections).length + ")" : ""}`] : null,
    wfSectionFlows(sections).length ? ["flow", `Process Flow${wfSectionFlows(sections).length > 1 ? "s (" + wfSectionFlows(sections).length + ")" : ""}`] : null,
    sections.attachments && sections.attachments.length ? ["attachments", `Attachments (${sections.attachments.length})`] : null,
    sections.related && sections.related.length ? ["related", `Related Cards (${sections.related.length})`] : null,
    sections.atAGlance ? ["glance", "At a glance"] : null,
  ].filter(Boolean);

  const controlsHtml = controls.length
    ? `<div class="card-section-controls" role="group" aria-label="Knowledge card sections">${controls.map(([key, label]) => `<button class="card-section-control${section === key ? " is-active" : ""}" type="button" data-card-section="${key}">${label}</button>`).join("")}</div>`
    : "";

  const panelBody = section ? cardSectionBody(card, section) : "";
  const panelHtml = panelBody
    ? `<div class="card-section-panel"><div class="card-section-top"><button class="text-button" type="button" data-card-back>← Back to card</button></div>${panelBody}</div>`
    : "";
  const savedForReview = savedCards.some((item) => item.ref === card.ref);

  return `
    <header class="card-header">
      <div class="card-header-top">
        <div class="card-header-main">
          <div class="card-identity"><span>${escapeHtml(card.ref)}</span><span>Version ${card.version || 1}</span></div>
          <p class="card-path">${escapeHtml(card.path)}</p>
          <div class="keywords" aria-label="Keywords">${card.keywords.map((keyword) => `<span>${escapeHtml(keyword)}</span>`).join("")}</div>
        </div>
        <div class="card-header-actions">
          <button class="card-save" type="button" data-save-card title="${savedForReview ? "Saved for review" : "Save this card for review"}" aria-label="${savedForReview ? "Saved" : "Save"} ${escapeHtml(card.ref)} for review">${savedForReview ? "✓&nbsp;Saved for review" : "+&nbsp;Save for review"}</button>
          <button class="card-update" type="button" data-card-update title="Suggest an update to this whole card" aria-label="Suggest an update to ${escapeHtml(card.ref)}">→&nbsp;Suggest update</button>
        </div>
      </div>
      <h3>${escapeHtml(card.title)}</h3>
      <p class="card-summary">${escapeHtml(card.summary)}</p>
    </header>
    <div class="card-sections">
      ${controlsHtml}
      ${panelHtml}
    </div>
    <footer class="card-meta">${card.updatedLabel ? `<span>${escapeHtml(card.updatedLabel)}</span>` : ""}${card.approvedBy ? ` <span>Approved by ${escapeHtml(card.approvedBy)}</span>` : ""}</footer>`;
}

function renderKnowledgeCard(card, section = null) {
  card = cards.find((live) => live.ref === card.ref) || card;
  const cardHost = $("#knowledgeCard");
  currentOpenCard = card;
  currentCardSection = section;
  cardHost.innerHTML = cardViewHtml(card, section);

  const tableSearch = $("#tableSearchInput");
  if (tableSearch) tableSearch.addEventListener("input", (event) => filterTableRows(event.target.value));
  renderSavedCards();
}

function renderSavedCards() {
  const tray = $("#savedCardTray");
  if (!tray) return;
  const hasSavedCards = savedCards.length > 0;
  const reviewOpen = !$("#savedReviewState").hidden;
  tray.hidden = !hasSavedCards || reviewOpen;
  if (!hasSavedCards) {
    tray.innerHTML = "";
    if (!$("#savedReviewState").hidden) leaveSavedReview();
    return;
  }
  tray.innerHTML = `
    <div class="saved-card-tray-head"><strong>Saved cards · ${savedCards.length}</strong><div class="saved-card-tray-actions"><button class="text-button" type="button" data-review-saved-cards>Review all</button><button class="saved-card-tray-clear" type="button" data-clear-saved-cards>Clear</button></div></div>
    <div class="saved-card-list">${savedCards.map((card) => `
      <div class="saved-card-entry">
        <button class="saved-card-open${currentOpenCard && currentOpenCard.ref === card.ref ? " is-active" : ""}" type="button" data-open-saved-card="${escapeHtml(card.ref)}" aria-current="${currentOpenCard && currentOpenCard.ref === card.ref ? "page" : "false"}" title="Open ${escapeHtml(card.title)}"><span aria-hidden="true">▾</span><span><strong>${escapeHtml(card.title)}</strong><small>${escapeHtml(card.ref)}</small></span></button>
        <button class="saved-card-remove" type="button" data-remove-saved-card="${escapeHtml(card.ref)}" aria-label="Remove ${escapeHtml(card.ref)} from review">×</button>
      </div>`).join("")}</div>`;
  if (!$("#savedReviewState").hidden) renderSavedCardReview();
}

function reviewCapacity() {
  const width = window.innerWidth;
  if (width >= 1600) return 5;
  if (width >= 1366) return 4;
  if (width >= 1024) return 3;
  if (width >= 768) return 2;
  return 1;
}

function saveCurrentCard() {
  if (!currentOpenCard) return;
  if (savedCards.some((card) => card.ref === currentOpenCard.ref)) {
    showToast(`${currentOpenCard.ref} is already selected for review`);
    return;
  }
  const capacity = reviewCapacity();
  if (savedCards.length >= capacity) {
    showToast(`This screen can review up to ${capacity} card${capacity === 1 ? "" : "s"} at once. Remove one before adding another.`);
    return;
  }
  savedCards.push(currentOpenCard);
  persistSavedCards();
  renderKnowledgeCard(currentOpenCard, currentCardSection);
  showToast(`${currentOpenCard.ref} saved for review`);
}

function openSavedCard(ref) {
  const card = savedCards.find((item) => item.ref === ref);
  if (!card) return;
  cardOrigin = "saved";
  activateView("home");
renderKnowledgeCard(card, null);
  $("#orbitState").hidden = true;
  $("#resultsState").hidden = true;
  $("#cardState").hidden = false;
  $("#cardState").scrollTop = 0;
  updateCardBackControls();
}

function captureSavedReviewReturnState() {
  const active = $("[data-view-panel].is-active");
  if (!active || active.dataset.viewPanel !== "home") return { view: active ? active.dataset.viewPanel : "home" };
  if (!$("#cardState").hidden && currentOpenCard) return { view: "home", state: "card", card: currentOpenCard, section: currentCardSection };
  if (!$("#resultsState").hidden && lastSearch) return { view: "home", state: "search", query: lastSearch };
  return { view: "home", state: "orbit" };
}

function leaveSavedReview() {
  const returnState = savedReviewReturnState;
  savedReviewReturnState = null;
  if (!returnState || returnState.view === "home") {
    activateView("home");
    if (returnState && returnState.state === "card" && returnState.card) {
renderKnowledgeCard(returnState.card, returnState.section);
      $("#orbitState").hidden = true;
      $("#resultsState").hidden = true;
      $("#orbitCardList").hidden = true;
      $("#cardState").hidden = false;
      updateCardBackControls();
    } else if (returnState && returnState.state === "search" && returnState.query) {
      runSearch(returnState.query);
    }
    renderSavedCards();
    return;
  }
  activateView(returnState.view);
  renderSavedCards();
}

function reviewSections(card) {
  const sections = card.sections || {};
  return [
    sections.table && ["table", "Table"],
    sections.flow && ["flow", "Process Flow"],
    sections.attachments && sections.attachments.length && ["attachments", `Attachments (${sections.attachments.length})`],
    sections.related && sections.related.length && ["related", `Related Cards (${sections.related.length})`],
    sections.atAGlance && ["glance", "At a glance"],
  ].filter(Boolean);
}

function moveCurrentInfoToReview() {
  const currentInfo = $("#currentInfo");
  const reviewLayout = $("#savedReviewLayout");
  if (currentInfo && reviewLayout && currentInfo.parentElement !== reviewLayout) reviewLayout.append(currentInfo);
}

function restoreCurrentInfoFromReview() {
  const currentInfo = $("#currentInfo");
  const homeGrid = $("#homeGrid");
  if (currentInfo && homeGrid && currentInfo.parentElement !== homeGrid) homeGrid.append(currentInfo);
}

function reviewFlowDetailHtml(card) {
  const selectedId = reviewFlowDetails[card.ref];
  const model = flowModel(card.sections.flow);
  const nodes = model ? [...model.path, ...Object.values(model.branches).flat()] : [];
  const selected = nodes.find((node) => node.id === selectedId);
  return selected
    ? `<div class="node-detail"><strong>${escapeHtml(selected.title)}</strong><span>${escapeHtml(selected.detail || "")}</span></div>`
    : `<div class="node-detail"><strong>Select a flow node</strong><span>Its short text appears here without expanding every node.</span></div>`;
}

function reviewSectionContent(card, section) {
  const sections = card.sections || {};
  if (section === "table" && sections.table) {
    return `<div class="section-title-row"><h4>${escapeHtml(sections.table.title)}</h4></div><div class="table-wrap"><table><thead><tr>${sections.table.columns.map((column) => `<th>${escapeHtml(column)}</th>`).join("")}</tr></thead><tbody>${sections.table.rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  if (section === "flow" && sections.flow) {
    const model = flowModel(sections.flow);
    if (!model) return "";
    return `<div class="section-title-row"><h4>${escapeHtml(sections.flow.title)}</h4><button class="text-button" type="button" data-review-flow-expand="${escapeHtml(card.ref)}">Expand flow</button></div><div class="flow-viewport"><div class="flow-canvas" aria-label="${escapeHtml(sections.flow.title)}">${flowPathHtml(model)}</div></div>${reviewFlowDetailHtml(card)}`;
  }
  if (section === "attachments" && sections.attachments) {
    return `<div class="section-title-row"><h4>Attachments</h4></div><div class="detail-body attachment-list">${sections.attachments.map((attachment) => `<div><span class="file-icon">${escapeHtml(attachment.type)}</span><span><strong>${escapeHtml(attachment.name)}</strong><small>${escapeHtml(attachment.role)} · ${escapeHtml(attachment.size)}</small></span><button class="text-button" type="button" data-toast="${escapeHtml(attachment.action)}">${escapeHtml(attachment.action)}</button></div>`).join("")}</div>`;
  }
  if (section === "related" && sections.related) {
    return `<div class="section-title-row"><h4>Related Cards</h4></div><div class="detail-body attachment-list">${sections.related.map((link) => `<div class="related-card"><span class="related-ref">${escapeHtml(link.ref)}</span><span><strong>${escapeHtml(link.title)}</strong>${link.reason ? `<small>${escapeHtml(link.reason)}</small>` : ""}</span></div>`).join("")}</div>`;
  }
  if (section === "glance" && sections.atAGlance) return glanceSectionHtml(sections.atAGlance);
  return "";
}

// Multiple structured sections are canonical for new records. The first-item
// mirrors preserve seeded cards and existing saved drafts without migration.
function wfSectionTables(sections) { return Array.isArray(sections && sections.tables) ? sections.tables : (sections && sections.table ? [sections.table] : []); }
function wfSectionFlows(sections) { return Array.isArray(sections && sections.flows) ? sections.flows : (sections && sections.flow ? [sections.flow] : []); }
function wfDraftTables(draft) {
  if (!Array.isArray(draft.tables)) draft.tables = draft.table ? [draft.table] : [];
  else if (draft.table && !draft.tables.includes(draft.table)) draft.tables.unshift(draft.table);
  draft.table = draft.tables[0] || null;
  return draft.tables;
}
function wfDraftFlows(draft) {
  if (!Array.isArray(draft.flows)) draft.flows = draft.flow ? [draft.flow] : [];
  else if (draft.flow && !draft.flows.includes(draft.flow)) draft.flows.unshift(draft.flow);
  draft.flow = draft.flows[0] || null;
  return draft.flows;
}
function wfSyncStructuredMirrors(draft) {
  draft.table = (draft.tables || [])[0] || null;
  draft.flow = (draft.flows || [])[0] || null;
}

function renderSavedCardReview() {
  const host = $("#savedReviewContent");
  if (!host) return;
  if (!savedCards.length) {
    host.innerHTML = "";
    return;
  }
  host.innerHTML = `
    <div class="saved-review-head">
      <div><span class="eyebrow">Agent Page</span><h1 id="savedReviewHeading">Saved Card Review</h1><p>Compare approved cards and open each card's sections independently.</p></div>
      <div class="saved-review-actions"><button class="button button-quiet" type="button" data-leave-saved-review>Back to previous view</button><button class="button" type="button" data-add-more-saved-cards>Add more</button><button class="button" type="button" data-clear-saved-cards>Clear all</button></div>
    </div>
    <div class="saved-review-grid">${savedCards.map((card) => `
      <article class="saved-review-card" data-review-card="${escapeHtml(card.ref)}">
        <div class="saved-review-card-top"><span class="saved-review-ref">${escapeHtml(card.ref)}</span><div><button class="section-update" type="button" data-review-card-update="${escapeHtml(card.ref)}">→ Suggest update</button><button class="saved-card-remove" type="button" data-remove-saved-card="${escapeHtml(card.ref)}" aria-label="Remove ${escapeHtml(card.ref)} from review">×</button></div></div>
        <p class="saved-review-path">${escapeHtml(card.path)}</p>
        <div class="keywords" aria-label="Keywords">${(card.keywords || []).map((keyword) => `<span>${escapeHtml(keyword)}</span>`).join("")}</div>
        <h2>${escapeHtml(card.title)}</h2>
        <p class="saved-review-summary">${escapeHtml(card.summary)}</p>
        <div class="card-sections"><div class="card-section-controls" role="group" aria-label="${escapeHtml(card.ref)} sections">${reviewSections(card).map(([key, label]) => `<button class="card-section-control${reviewOpenSections[card.ref] === key ? " is-active" : ""}" type="button" data-review-section="${key}" data-review-card-ref="${escapeHtml(card.ref)}">${escapeHtml(label)}</button>`).join("")}</div>${reviewOpenSections[card.ref] ? `<div class="card-section-panel">${reviewSectionContent(card, reviewOpenSections[card.ref])}</div>` : ""}</div>
        <div class="saved-review-meta"><span>Version ${escapeHtml(card.version || 1)}</span><span>${escapeHtml(card.updatedLabel || "Approved knowledge")}</span>${card.approvedBy ? `<span>Approved by ${escapeHtml(card.approvedBy)}</span>` : ""}</div>
      </article>`).join("")}
    </div>`;
}

function openSavedReview() {
  if (!savedCards.length) return;
  savedReviewReturnState = captureSavedReviewReturnState();
  activateView("review");
  moveCurrentInfoToReview();
  renderSavedCards();
  renderSavedCardReview();
}

function addMoreSavedCards() {
  savedReviewReturnState = null;
  activateView("home");
  renderSavedCards();
}

function removeSavedCard(ref) {
  const index = savedCards.findIndex((card) => card.ref === ref);
  if (index === -1) return;
  savedCards.splice(index, 1);
  persistSavedCards();
  renderSavedCards();
  if (currentOpenCard && currentOpenCard.ref === ref) renderKnowledgeCard(currentOpenCard, currentCardSection);
}

function clearSavedCards() {
  if (!savedCards.length) return;
  savedCards = [];
  persistSavedCards();
  renderSavedCards();
  if (currentOpenCard) renderKnowledgeCard(currentOpenCard, currentCardSection);
}

function filterTableRows(query) {
  const normalized = normalize(query);
  $$("#tableBody tr").forEach((row) => {
    const matches = !normalized || [...row.cells].some((cell) => normalize(cell.textContent).includes(normalized));
    row.hidden = !matches;
  });
}

function showFlowDetail(button, detail = $("#flowNodeDetail"), card = flowFullscreen ? fullscreenFlowCard : currentOpenCard) {
  const id = button.dataset.flowNode;
  if (!detail || !card || !card.sections || !card.sections.flow) return;
  const model = flowModel(card.sections.flow);
  if (!model) return;
  const allNodes = [];
  model.path.forEach((node) => {
    allNodes.push(node);
    (model.branches[node.id] || []).forEach((branch) => allNodes.push(branch));
  });
  const node = allNodes.find((item) => item.id === id);
  if (!node) return;
  detail.innerHTML = `<strong>${escapeHtml(node.title)}</strong><span>${escapeHtml(node.detail || "")}</span>`;
}

function flowZoomTargets() {
  if (flowFullscreen) {
    return {
      canvas: $("#flowExpandedOverlay [data-flow-fs-canvas]"),
      viewport: $("#flowExpandedOverlay [data-flow-fs-viewport]"),
      label: $("#flowExpandedOverlay [data-flow-fs-zoom-level]"),
    };
  }
  return { canvas: $(".flow-canvas.is-expanded"), viewport: $(".flow-viewport"), label: $(".flow-zoom-level") };
}

function applyFlowZoom(action) {
  if (action === "fit") { fitFlowTarget(); return; }
  if (action === "in") flowZoom = clamp(Math.round(flowZoom * 1.25 * 10) / 10, 0.5, 2.5);
  else if (action === "out") flowZoom = clamp(Math.round((flowZoom / 1.25) * 10) / 10, 0.5, 2.5);
  lastFlowZoomAction = action;
  const targets = flowZoomTargets();
  if (!targets.canvas) return;
  targets.canvas.style.transform = `scale(${flowZoom})`;
  targets.canvas.style.transformOrigin = "0 0";
  if (flowFullscreen) {
    const wrap = $("#flowExpandedOverlay [data-flow-fs-canvaswrap]");
    if (wrap) {
      wrap.style.width = `${targets.canvas.scrollWidth * flowZoom}px`;
      wrap.style.height = `${targets.canvas.scrollHeight * flowZoom}px`;
      const needsScroll = targets.viewport.scrollWidth > targets.viewport.clientWidth || targets.viewport.scrollHeight > targets.viewport.clientHeight;
      targets.viewport.classList.toggle("is-scrollable", needsScroll);
      const msg = $("#flowExpandedOverlay [data-flow-fs-msg]");
      if (msg) msg.hidden = !needsScroll;
    }
  }
  if (targets.label) targets.label.textContent = `${Math.round(flowZoom * 100)}%`;
}

function flowFitMinScale() { return 0.55; }

function fitFlowTarget() {
  const { canvas, viewport, label } = flowZoomTargets();
  if (!canvas) return;
  if (flowFullscreen && fullscreenFlowLayoutMode) {
    fitFlowLayoutWorkspace(canvas, viewport, label);
    return;
  }
  const isFs = flowFullscreen;
  const wrap = isFs ? $("#flowExpandedOverlay [data-flow-fs-canvaswrap]") : null;
  const msg = isFs ? $("#flowExpandedOverlay [data-flow-fs-msg]") : null;
  const baseWidth = canvas.scrollWidth || 1;
  const baseHeight = canvas.scrollHeight || 1;
  const pad = isFs ? 36 : 24;
  const viewWidth = ((viewport && viewport.clientWidth) || 820) - pad;
  const viewHeight = ((viewport && viewport.clientHeight) || 440) - pad;
  const minReadable = flowFitMinScale();
  const desired = Math.min(viewWidth / baseWidth, viewHeight / baseHeight);
  const scale = clamp(desired, minReadable, 1);
  let needsScroll = false;
  flowZoom = Math.round(scale * 10) / 10;
  if (wrap) {
    wrap.style.width = `${baseWidth * scale}px`;
    wrap.style.height = `${baseHeight * scale}px`;
  }
  canvas.style.transform = `scale(${scale})`;
  canvas.style.transformOrigin = "0 0";
  canvas.style.position = "relative";
  if (viewport) {
    needsScroll = Boolean(wrap && (viewport.scrollWidth > viewport.clientWidth || viewport.scrollHeight > viewport.clientHeight));
    viewport.classList.toggle("is-scrollable", needsScroll);
    if (needsScroll) {
      viewport.scrollLeft = Math.max(0, (viewport.scrollWidth - viewport.clientWidth) / 2);
      viewport.scrollTop = Math.max(0, (viewport.scrollHeight - viewport.clientHeight) / 2);
    } else {
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
    }
  }
  if (msg) msg.hidden = !needsScroll;
  if (label) label.textContent = `${Math.round(scale * 100)}%`;
  lastFlowZoomAction = "fit";
}

// The editable view retains its large board for arranging. Fit must instead use
// the occupied node bounds, then centre that content in the visible viewport.
function fitFlowLayoutWorkspace(canvas, viewport, label) {
  const graph = canvas.querySelector("[data-flow-fs-layout-canvas]");
  const wrap = $("#flowExpandedOverlay [data-flow-fs-canvaswrap]");
  const msg = $("#flowExpandedOverlay [data-flow-fs-msg]");
  if (!graph || !viewport || !wrap) return;
  const nodes = [...graph.querySelectorAll("[data-node-id]")];
  if (!nodes.length) return;
  const bounds = nodes.reduce((box, node) => ({
    left: Math.min(box.left, node.offsetLeft),
    top: Math.min(box.top, node.offsetTop),
    right: Math.max(box.right, node.offsetLeft + node.offsetWidth),
    bottom: Math.max(box.bottom, node.offsetTop + node.offsetHeight),
  }), { left: Infinity, top: Infinity, right: 0, bottom: 0 });
  const pad = 56;
  const contentWidth = Math.max(1, bounds.right - bounds.left + pad * 2);
  const contentHeight = Math.max(1, bounds.bottom - bounds.top + pad * 2);
  const scale = clamp(Math.min((viewport.clientWidth - 24) / contentWidth, (viewport.clientHeight - 24) / contentHeight), 0.35, 1);
  flowZoom = Math.round(scale * 100) / 100;
  canvas.style.transform = `scale(${flowZoom})`;
  canvas.style.transformOrigin = "0 0";
  wrap.style.width = `${graph.offsetWidth * flowZoom}px`;
  wrap.style.height = `${graph.offsetHeight * flowZoom}px`;
  const centerX = (bounds.left + bounds.right) / 2 * flowZoom;
  const centerY = (bounds.top + bounds.bottom) / 2 * flowZoom;
  viewport.scrollLeft = Math.max(0, centerX - viewport.clientWidth / 2);
  viewport.scrollTop = Math.max(0, centerY - viewport.clientHeight / 2);
  const needsScroll = viewport.scrollWidth > viewport.clientWidth || viewport.scrollHeight > viewport.clientHeight;
  viewport.classList.toggle("is-scrollable", needsScroll);
  if (msg) msg.hidden = !needsScroll;
  if (label) label.textContent = `${Math.round(flowZoom * 100)}%`;
  lastFlowZoomAction = "fit";
  bakeFlowGeometry(graph);
}

function sizeFlowFullscreenWorkspace(canvas, viewport, label) {
  const graph = canvas.querySelector("[data-flow-fs-layout-canvas]");
  const wrap = $("#flowExpandedOverlay [data-flow-fs-canvaswrap]");
  const msg = $("#flowExpandedOverlay [data-flow-fs-msg]");
  if (!graph || !viewport || !wrap) return;
  const width = Math.max(1800, Math.ceil(viewport.clientWidth * 2), graph.scrollWidth + 360);
  const height = Math.max(1000, Math.ceil(viewport.clientHeight * 1.65), graph.scrollHeight + 260);
  graph.style.width = `${width}px`;
  graph.style.height = `${height}px`;
  flowZoom = 1;
  canvas.style.transform = "none";
  wrap.style.width = `${width}px`;
  wrap.style.height = `${height}px`;
  viewport.classList.add("is-scrollable");
  viewport.scrollLeft = 0;
  viewport.scrollTop = 0;
  if (msg) msg.hidden = false;
  if (label) label.textContent = "100%";
  lastFlowZoomAction = "fit";
  bakeFlowGeometry(graph);
}

// The expanded flow is a real canvas: when zoom creates overflow, drag any
// empty part of the canvas to pan without accidentally selecting a node.
function bindFlowFullscreenPan() {
  const viewport = $("#flowExpandedOverlay [data-flow-fs-viewport]");
  if (!viewport) return;
  let drag = null;
  const stop = (event) => {
    if (!drag) return;
    if (viewport.hasPointerCapture && viewport.hasPointerCapture(drag.pointerId)) viewport.releasePointerCapture(drag.pointerId);
    drag = null;
    viewport.classList.remove("is-panning");
    if (event) event.preventDefault();
  };
  viewport.addEventListener("pointerdown", (event) => {
    if (!flowFullscreen || event.button !== 0 || !viewport.classList.contains("is-scrollable")) return;
    if (event.target.closest("button, input, textarea, label")) return;
    drag = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(event.pointerId);
    viewport.classList.add("is-panning");
    event.preventDefault();
  });
  viewport.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.pointerId) return;
    viewport.scrollLeft = drag.left - (event.clientX - drag.x);
    viewport.scrollTop = drag.top - (event.clientY - drag.y);
    event.preventDefault();
  });
  viewport.addEventListener("pointerup", stop);
  viewport.addEventListener("pointercancel", stop);
}

bindFlowFullscreenPan();

function openFlowFullscreen(source, options) {
  // One popup for every flow: approved cards pass a card, editable flows
  // (composer, build) pass the draft whose `flow` is a nodes[]/edges[] DAG.
  // Always rendered the SAME way · glass shell, translucent backdrop, flat
  // horizontal path with branch pills, node detail, zoom/fit. In edit mode
  // (options.host) a tools row appears so you can add steps/decisions/branches
  // right inside the popup, with the card visible behind the backdrop.
  options = options || {};
  fullscreenFlowDraft = null;
  fullscreenFlowEditHost = null;
  fullscreenFlowLayoutMode = false;
  let card = null;
  if (source && source.flow && Array.isArray(source.flow.nodes)) {
    const section = flowDagToPathModel(source.flow);
    if (!section || !(section.path || []).length) return;
    card = { sections: { flow: section } };
    fullscreenFlowDraft = source;
    fullscreenFlowEditHost = options.host || null;
    fullscreenFlowLayoutMode = true;
  } else {
    card = source || currentOpenCard;
    if (!card || !card.sections || !card.sections.flow) return;
  }
  fullscreenFlowCard = card;
  renderFlowFullscreenOverlay(true);
}

function selectedFullscreenFlowNode() {
  if (!fullscreenFlowDraft || !fullscreenFlowDraft.flow) return null;
  return (fullscreenFlowDraft.flow.nodes || []).find((node) => node.id === wfState.flowSelectedNodeId) || null;
}

function renderFlowFullscreenDetail() {
  const detail = $("#flowExpandedOverlay [data-flow-fs-detail]");
  const node = selectedFullscreenFlowNode();
  if (!detail) return;
  if (!node) {
    detail.innerHTML = `<div class="node-detail" id="flowFsNodeDetail" aria-live="polite"><strong>Select a flow node</strong><span>Its short text appears here without expanding every node.</span></div>`;
    return;
  }
  const type = node.type === "decision" ? "Decision" : "Step";
  const branch = (fullscreenFlowDraft.flow.edges || []).find((edge) => edge.targetNodeId === node.id && String(edge.label || "").trim() !== "");
  const branchField = branch ? `<label>Branch label<input type="text" data-flow-fs-branch-label value="${escapeHtml(branch.label || "")}"></label>` : "";
  detail.innerHTML = `<div class="flow-fs-node-editor" id="flowFsNodeDetail" aria-live="polite">
    <strong>Editing ${type}</strong>
    <label>${type} title<input type="text" data-flow-fs-node-title value="${escapeHtml(node.title || "")}"></label>
    <label>Detail<textarea data-flow-fs-node-detail rows="3">${escapeHtml(node.detail || "")}</textarea></label>
    ${branchField}
    <button class="text-button" type="button" data-flow-fs-delete-node>Delete selected ${type.toLowerCase()}</button>
  </div>`;
}

function bindFlowFullscreenLayout(graph) {
  graph.addEventListener("pointerdown", (event) => {
    const nodeEl = event.target.closest("[data-node-id]");
    if (!nodeEl || !fullscreenFlowDraft) return;
    event.preventDefault();
    const node = (fullscreenFlowDraft.flow.nodes || []).find((item) => item.id === nodeEl.dataset.nodeId);
    if (!node) return;
    const base = (wfState.lastFlowBaseOffsets && wfState.lastFlowBaseOffsets[node.id]) || { x: 0, y: 0 };
    const origin = { x: (node.manual && node.manual.x) || 0, y: (node.manual && node.manual.y) || 0 };
    const start = { x: event.clientX, y: event.clientY };
    nodeEl.classList.add("is-dragging");
    const move = (moveEvent) => {
      const scale = flowZoom || 1;
      const left = Math.max(18, base.x + origin.x + (moveEvent.clientX - start.x) / scale);
      const top = Math.max(18, base.y + origin.y + (moveEvent.clientY - start.y) / scale);
      node.manual = { x: left - base.x, y: top - base.y };
      nodeEl.style.left = `${left}px`;
      nodeEl.style.top = `${top}px`;
      graph.style.width = `${Math.max(graph.scrollWidth, left + nodeEl.offsetWidth + 48)}px`;
      graph.style.height = `${Math.max(graph.scrollHeight, top + nodeEl.offsetHeight + 48)}px`;
      bakeFlowGeometry(graph);
    };
    const end = () => {
      nodeEl.classList.remove("is-dragging");
      wfMarkUnsaved(fullscreenFlowDraft);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
  });
}

function renderFlowFullscreenLayout(canvas) {
  const scratch = document.createElement("div");
  scratch.innerHTML = renderFlowProposal(fullscreenFlowDraft, { workspace: true });
  const graph = scratch.querySelector("[data-flow-canvas]");
  if (!graph) return false;
  graph.removeAttribute("data-flow-canvas");
  graph.dataset.flowFsLayoutCanvas = "";
  graph.classList.add("flow-fs-layout-canvas");
  canvas.innerHTML = "";
  canvas.appendChild(graph);
  bindFlowFullscreenLayout(graph);
  window.requestAnimationFrame(() => bakeFlowGeometry(graph));
  return true;
}

// Re-render the expanded overlay (on open and after every in-popup edit). The
// flat card-style path stays identical between every host; edit mode adds the
// tools row (+ Add step / + Add decision / + Add branch) over the backdrop.
function renderFlowFullscreenOverlay(fitOnNextFrame) {
  if (!fullscreenFlowCard) return;
  if (fullscreenFlowDraft) {
    const section = flowDagToPathModel(fullscreenFlowDraft.flow);
    if (!section || !(section.path || []).length) { closeFlowFullscreen(); return; }
    if (!wfState.flowSelectedNodeId && section.path.length) wfState.flowSelectedNodeId = section.path[0].id;
    fullscreenFlowCard = { sections: { flow: section } };
  }
  const section = fullscreenFlowCard.sections && fullscreenFlowCard.sections.flow;
  const model = flowModel(section);
  if (!model) return;
  $("#flowFsHeading").textContent = section.title;
  const canvas = $("#flowExpandedOverlay [data-flow-fs-canvas]");
  const edit = Boolean(fullscreenFlowDraft);
  const layout = edit && fullscreenFlowLayoutMode;
  canvas.classList.toggle("is-layout", layout);
  if (layout) renderFlowFullscreenLayout(canvas);
  else canvas.innerHTML = flowPathHtml(model);
  canvas.setAttribute("aria-label", section.title);
  const wrap = $("#flowExpandedOverlay [data-flow-fs-canvaswrap]");
  if (wrap) { wrap.style.width = ""; wrap.style.height = ""; }
  $("#flowExpandedOverlay [data-flow-fs-viewport]").classList.remove("is-scrollable");
  const msg = $("#flowExpandedOverlay [data-flow-fs-msg]");
  if (msg) msg.hidden = true;
  const tools = $("#flowExpandedOverlay #flowFsTools");
  if (tools) tools.hidden = !edit;
  if (edit) {
    const title = tools && tools.querySelector("[data-flow-fs-title]");
    if (title) title.value = fullscreenFlowDraft.flow.title || "";
    const sel = wfState.flowSelectedNodeId;
    if (!layout) canvas.querySelectorAll(".flow-node").forEach((b) => b.classList.toggle("is-selected", b.dataset.flowNode === sel));
    syncFlowFullscreenTools();
    renderFlowFullscreenDetail();
  } else {
    $("#flowExpandedOverlay [data-flow-fs-detail]").innerHTML = `<div class="node-detail" id="flowFsNodeDetail" aria-live="polite"><strong>Select a flow node</strong><span>Its short text appears here without expanding every node.</span></div>`;
  }
  flowFullscreen = true;
  $("#flowExpandedOverlay").hidden = false;
  flowZoom = 1;
  canvas.style.transform = "none";
  lastFlowZoomAction = "in";
  window.requestAnimationFrame(() => {
    if (layout) sizeFlowFullscreenWorkspace(canvas, $("#flowExpandedOverlay [data-flow-fs-viewport]"), $("#flowExpandedOverlay [data-flow-fs-zoom-level]"));
    else fitFlowTarget();
  });
}

// Even while expanded you can add steps/decisions using the tools row; branch
// only makes sense attached to a selected Decision node.
function syncFlowFullscreenTools() {
  const tools = $("#flowExpandedOverlay #flowFsTools");
  if (!tools || !fullscreenFlowDraft) return;
  const branch = tools.querySelector("[data-flow-fs-add-branch]");
  if (branch) {
    const node = (fullscreenFlowDraft.flow.nodes || []).find((n) => n.id === wfState.flowSelectedNodeId);
    branch.disabled = !(node && node.type === "decision");
  }
}

function closeFlowFullscreen() {
  if (!flowFullscreen) return;
  flowFullscreen = false;
  fullscreenFlowCard = null;
  const host = fullscreenFlowEditHost;
  fullscreenFlowDraft = null;
  fullscreenFlowEditHost = null;
  fullscreenFlowLayoutMode = false;
  const overlay = $("#flowExpandedOverlay");
  overlay.hidden = true;
  const canvas = $("[data-flow-fs-canvas]", overlay);
  if (canvas) { canvas.innerHTML = ""; canvas.classList.remove("is-layout"); }
  if (host) refreshActiveStep(host);
}

function openCard(event) {
  const trigger = event.target.closest ? event.target.closest("[data-open-card]") : event.currentTarget;
  const ref = trigger && trigger.dataset.openCard;
  const card = cards.find((item) => item.ref === ref) || (currentOrbitNode && (currentOrbitNode.simCards || []).find((item) => item.ref === ref));
  if (!card) return;
  closeExpandedOrbit();
  const origin = (trigger && trigger.dataset.cardOrigin) || "orbit";
  if (origin !== "topic" && origin !== "search" && cardReturnPath.length) {
    orbitPath = cardReturnPath;
    currentOrbitNode = orbitPath[orbitPath.length - 1];
    cardReturnPath = [];
    orbitPage = 0;
  }
cardOrigin = origin;
  renderKnowledgeCard(card, null);
  $("#orbitState").hidden = true;
  $("#orbitCardList").hidden = true;
  $("#resultsState").hidden = true;
  $("#cardState").hidden = false;
  $("#cardState").scrollTop = 0;
  $("#orbitControlBar").hidden = false;
  $("#orbitPager").hidden = true;
  updateCardBackControls();
}

const ciItems = [];
let ciTab = "announcements";
let ciChangeSector = "all";
let ciChangeSubcategory = "all";
const ciTabDefs = [
  { key: "announcements", label: "Announcements" },
  { key: "events", label: "Events" },
  { key: "changes", label: "Changes" },
  { key: "celebrations", label: "Celebrations" },
];

function infoCardModifier(item) {
  if (item.urgent) return "urgent";
  const kind = String(item.kind || "").toLowerCase();
  if (kind.includes("event") || kind.includes("training")) return "event";
  if (kind.includes("change")) return "change";
  if (kind.includes("celebration")) return "celebration";
  return "";
}

function renderCiTabs() {
  $("#ciTabs").innerHTML = ciTabDefs.map((tab) =>
    `<button type="button" role="tab" data-ci-tab="${tab.key}" aria-selected="${ciTab === tab.key}" aria-controls="infoContent">${escapeHtml(tab.label)}</button>`).join("");
  $$("#ciTabs button").forEach((button) => button.classList.toggle("is-active", button.dataset.ciTab === ciTab));
}

function renderCiChangeFilter() {
  const filter = $("#ciChangeFilter");
  const sectorSelect = $("#ciChangeSector");
  const subcategorySelect = $("#ciChangeSubcategory");
  const isChanges = ciTab === "changes";
  filter.hidden = !isChanges;
  if (!isChanges) return;
  const sectors = getAgentVisibleHierarchy();
  if (!sectors.some((sector) => sector.id === ciChangeSector)) ciChangeSector = "all";
  sectorSelect.innerHTML = `<option value="all">All sectors</option>${sectors.map((sector) => `<option value="${escapeHtml(sector.id)}">${escapeHtml(sector.name)}</option>`).join("")}`;
  sectorSelect.value = ciChangeSector;
  const children = ciChangeSector === "all" ? [] : getAgentVisibleChildren(ciChangeSector);
  if (!children.some((child) => child.id === ciChangeSubcategory)) ciChangeSubcategory = "all";
  subcategorySelect.innerHTML = `<option value="all">All subcategories</option>${children.map((child) => `<option value="${escapeHtml(child.id)}">${escapeHtml(child.name)}</option>`).join("")}`;
  subcategorySelect.disabled = ciChangeSector === "all";
  subcategorySelect.value = ciChangeSubcategory;
}

function parseCiTimestamp(text) {
  const match = String(text || "").match(/(\d{1,2})\s+([A-Za-z]{3})[,\s]*(\d{1,2}):(\d{2})/);
  if (!match) return NaN;
  const months = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
  const day = parseInt(match[1], 10);
  const month = months[match[2]];
  const hour = parseInt(match[3], 10);
  const minute = parseInt(match[4], 10);
  return new Date(new Date().getFullYear(), month, day, hour, minute).getTime();
}

function ciMetaByPrefix(item, prefix) {
  const p = String(prefix).toLowerCase();
  return (item.meta || []).find((m) => m.toLowerCase().startsWith(p)) || "";
}

function ciCompare(a, b, tab) {
  if (tab === "announcements") {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return (parseCiTimestamp(ciMetaByPrefix(b, "Published")) || 0) - (parseCiTimestamp(ciMetaByPrefix(a, "Published")) || 0);
  }
  if (tab === "events") {
    return (parseCiTimestamp(ciMetaByPrefix(a, "")) || Infinity) - (parseCiTimestamp(ciMetaByPrefix(b, "")) || Infinity);
  }
  if (tab === "changes") {
    return (parseCiTimestamp(ciMetaByPrefix(a, "Effective")) || Infinity) - (parseCiTimestamp(ciMetaByPrefix(b, "Effective")) || Infinity);
  }
  if (tab === "celebrations") {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    const first = (item) => (item.meta || []).map(parseCiTimestamp).find((time) => !Number.isNaN(time)) || 0;
    return first(b) - first(a);
  }
  return 0;
}

function renderCurrentInfo() {
  renderCiTabs();
  renderCiChangeFilter();
  const host = $("#infoContent");
  const source = currentInformation[ciTab] || [];
  const items = source.filter((item) => {
    if (ciTab !== "changes") return true;
    if (ciChangeSector !== "all" && item.sector !== ciChangeSector) return false;
    return ciChangeSubcategory === "all" || item.subcategory === ciChangeSubcategory;
  }).slice().sort((a, b) => ciCompare(a, b, ciTab));
  ciItems.length = 0;
  host.innerHTML = items.length ? items.map((item) => {
    ciItems.push(item);
    const index = ciItems.length - 1;
    return `
      <article class="info-card ${infoCardModifier(item)}" data-info-open="${index}">
        <span class="info-kind">${escapeHtml(item.kind)}</span>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.body)}</p>
        <div class="info-meta">${item.meta.map((value) => `<span>${escapeHtml(value)}</span>`).join("")}</div>
      </article>`;
  }).join("") : `<p class="empty-state">No changes for this sector.</p>`;
}

function setCiCollapsed(collapsed) {
  document.body.classList.toggle("ci-collapsed", collapsed);
  $("#currentInfo").setAttribute("data-collapsed", String(collapsed));
  $("#ciToggle").title = collapsed ? "Expand Operation Alerts" : "Collapse Operation Alerts";
  $("#ciToggle").setAttribute("aria-label", collapsed ? "Expand Operation Alerts" : "Collapse Operation Alerts");
  $("#ciToggle").setAttribute("aria-expanded", String(!collapsed));
  window.requestAnimationFrame(renderOrbit);
  if (collapsed) window.requestAnimationFrame(() => $("#ciReopen").focus());
}

function openInfoDetail(index) {
  const item = ciItems[index];
  if (!item) return;
  $("#infoDetailKind").textContent = item.kind;
  $("#infoDetailTitle").textContent = item.title;
  $(".info-detail-body").textContent = item.body;
  $("#infoDetailMeta").innerHTML = item.meta.map((value) => `<span>${escapeHtml(value)}</span>`).join("");
  $("#infoDetailModal").hidden = false;
  $("#infoDetailModal").scrollTop = 0;
}

const allowedFileExtensions = new Set(["pdf", "docx", "xlsx", "csv", "pptx", "txt", "png", "jpg", "jpeg", "webp", "eml", "msg"]);
const maxFileSize = 25 * 1024 * 1024;

function formatFileSize(bytes) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function renderFileQueue(kind) {
  const queue = $(`[data-file-queue="${kind}"]`);
  if (!queue) return;
  const files = queuedFiles[kind];
  if (!files.length) {
    queue.innerHTML = `<p class="empty-state">No files added.</p>`;
    return;
  }
  queue.innerHTML = files.map((file, index) => `
    <div class="file-row">
       <span class="file-icon">${escapeHtml(file.extension.toUpperCase())}</span>
       <span><strong>${escapeHtml(file.name)}</strong><small>${formatFileSize(file.size)} · identified by extension/MIME</small></span>
       <select aria-label="Label ${escapeHtml(file.name)}" data-file-label="${index}"><option ${file.label === "Main" ? "selected" : ""}>Main</option><option ${file.label === "Supporting" ? "selected" : ""}>Supporting</option><option ${file.label === "Table source" ? "selected" : ""}>Table source</option><option ${file.label === "Flow attachment" ? "selected" : ""}>Flow attachment</option></select>
       <button class="text-button" type="button" data-remove-file="${index}">Remove</button>
     </div>`).join("");
  $$(`[data-file-label]`, queue).forEach((select) => select.addEventListener("change", () => {
    queuedFiles[kind][Number(select.dataset.fileLabel)].label = select.value;
  }));
  $$(`[data-remove-file]`, queue).forEach((button) => button.addEventListener("click", () => {
    queuedFiles[kind].splice(Number(button.dataset.removeFile), 1);
    renderFileQueue(kind);
  }));
}

function addFiles(kind, fileList) {
  const rejected = [];
  for (const file of [...fileList]) {
    const extension = file.name.split(".").pop().toLowerCase();
    if (!allowedFileExtensions.has(extension)) rejected.push(`${file.name}: file type is not allowed`);
    else if (file.size > maxFileSize) rejected.push(`${file.name}: exceeds 25 MB`);
    else if (queuedFiles[kind].length >= 10) rejected.push(`${file.name}: maximum of 10 files reached`);
    else queuedFiles[kind].push({ name: file.name, size: file.size, extension, label: "Supporting" });
  }
  renderFileQueue(kind);
  showToast(rejected.length ? rejected.join("; ") : `${fileList.length} file${fileList.length === 1 ? "" : "s"} added`);
}

function renderLifecycle(filter = "published") {
  const rows = filter === "all" ? lifecycleRows : lifecycleRows.filter((row) => row.status === filter);
  $("#lifecycleList").innerHTML = rows.map((row) => `
    <div class="life-row">
      <span class="life-ref">${row.ref}</span>
      <span><strong>${row.title}</strong><small>${row.meta}</small></span>
      <span class="status ${row.status === "published" ? "ready" : row.status === "review" ? "needs" : "rejected"}">${row.label}</span>
      <button class="button" type="button" data-toast="${row.status === "review" ? "Review actions: Confirm reviewed, create update draft, or archive" : row.status === "archived" ? "Archived detail opened with restore and replacement link" : "Published card detail opened"}">Open</button>
    </div>`).join("");
}

function renderTree() {
  renderHierarchyTree();
}

function findNode(node, id, path) {
  const nextPath = [...path, node];
  if (node.id === id) return { node, path: nextPath };
  for (const child of node.children || []) {
    const result = findNode(child, id, nextPath);
    if (result) return result;
  }
  return null;
}

document.addEventListener("click", (event) => {
  const toggle = event.target.closest("[data-wf-guide-toggle]");
  if (toggle) {
    event.preventDefault();
    const body = toggle.parentElement?.querySelector(".wf-guide-body");
    const open = body && body.hidden;
    if (body) body.hidden = !open;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    return;
  }
  const target = event.target.closest("button");
  if (!target) return;
  if (target.dataset.toast) showToast(target.dataset.toast);
  if (target.dataset.view) activateView(target.dataset.view);
});

$$(".nav-button[data-view]").forEach((button) => button.addEventListener("click", () => activateView(button.dataset.view)));
$$(".nav-add[data-view]").forEach((button) => button.addEventListener("click", () => {
  if (button.dataset.view === "submit") openSubmit("new");
  else activateView(button.dataset.view);
}));
$("#pendingHeader").addEventListener("click", () => openPendingRequests());
$("#draftsHeader").addEventListener("click", () => openAgentDrafts());
$("#headerAdd").addEventListener("click", () => openAgentWorkflow("new", null));
$$(".workspace-switch-button").forEach((button) => button.addEventListener("click", () => setWorkspace(button.dataset.workspace)));
$("#homeButton").addEventListener("click", () => {
  if (currentWorkspace !== "agent") setWorkspace("agent");
  returnToMainOrbit();
});
$("#headerCardBack").addEventListener("click", () => $("#backToResults").click());
$("#agentTreeButton").addEventListener("click", () => activateView("tree"));
$("#treeBackToOrbit").addEventListener("click", () => activateView(currentWorkspace === "agent" ? "home" : "manager"));

$("#menuButton").addEventListener("click", () => {
  const open = $("#sideNav").classList.toggle("is-open");
  $("#menuButton").setAttribute("aria-expanded", String(open));
});

$("#searchForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const query = $("#searchInput").value.trim();
  if (!query) {
    showToast("Enter a title, reference, path, or keyword");
    return;
  }
  activateView("home");
  runSearch(query);
});

$("#searchInput").addEventListener("input", (event) => {
  clearTimeout(searchDebounce);
  if (event.isComposing) return;
  searchDebounce = setTimeout(() => runSearch($("#searchInput").value), 120);
});
$("#searchInput").addEventListener("compositionend", () => {
  clearTimeout(searchDebounce);
  searchDebounce = setTimeout(() => runSearch($("#searchInput").value), 120);
});
$("#resetSearchScope").addEventListener("click", resetSearchScope);

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if ($("#flowExpandedOverlay") && !$("#flowExpandedOverlay").hidden) { closeFlowFullscreen(); return; }
      if ($("#orbitExpandedOverlay") && !$("#orbitExpandedOverlay").hidden) { closeExpandedOrbit(true); return; }
      $("#agentAddChooser") && ($("#agentAddChooser").hidden = true);
    $("#sideNav").classList.remove("is-open");
    $("#menuButton").setAttribute("aria-expanded", "false");
    $("#rejectModal").hidden = true;
    $("#infoDetailModal").hidden = true;
    $("#wfConfirmModal").hidden = true;
    $("#wfConfirmOk").onclick = null;
    $("#wfPickModal").hidden = true;
    wfRejectRequestId = null;
  }
});

$("#backToOrbit").addEventListener("click", () => {
  cardReturnPath = [];
  showOrbitState();
});
$("#backToResults").addEventListener("click", () => {
  if (cardOrigin === "topic" && currentOrbitCardList.length) {
    showOrbitCardList(currentOrbitCardList);
    return;
  }
  if (cardReturnPath.length) {
    orbitPath = cardReturnPath;
    cardReturnPath = [];
    currentOrbitNode = orbitPath[orbitPath.length - 1];
    orbitPage = 0;
    showOrbitState();
    return;
  }
  if (cardOrigin === "search" && lastSearch) { runSearch(lastSearch); return; }
  showOrbitState();
});
$("#orbitReset").addEventListener("click", () => {
  currentOrbitNode = hierarchy;
  orbitPath = [hierarchy];
  orbitPage = 0;
  cardReturnPath = [];
  showOrbitState();
});
$("#orbitBack").addEventListener("click", () => {
  if (cardOrigin === "topic" && currentOrbitCardList.length && !$("#cardState").hidden) {
    showOrbitCardList(currentOrbitCardList);
    return;
  }
  if (orbitPath.length < 2) return;
  orbitPath.pop();
  currentOrbitNode = orbitPath[orbitPath.length - 1];
  orbitPage = 0;
  showOrbitState();
});
$("#orbitPagerPrev").addEventListener("click", () => { orbitPage--; renderOrbit(); });
$("#orbitPagerNext").addEventListener("click", () => { orbitPage++; renderOrbit(); });

function bindCardSectionClicks() {
  $("#knowledgeCard").addEventListener("click", (event) => {
    const openRelated = event.target.closest("[data-open-card]");
    if (openRelated) { openCard(event); return; }
    const saveCard = event.target.closest("[data-save-card]");
    if (saveCard) { saveCurrentCard(); return; }
    const cardUpdate = event.target.closest("[data-card-update]");
    if (cardUpdate && currentOpenCard) { openUpdateRequest(currentOpenCard.ref, "whole", currentOpenCard, currentCardSection); return; }
    const sectionUpdate = event.target.closest("[data-section-update]");
    if (sectionUpdate && currentOpenCard) { openUpdateRequest(currentOpenCard.ref, sectionUpdate.dataset.sectionUpdate, currentOpenCard, currentCardSection); return; }
    const section = event.target.closest("[data-card-section]");
    if (section && currentOpenCard) { renderKnowledgeCard(currentOpenCard, section.dataset.cardSection); return; }
    const backToCard = event.target.closest("[data-card-back]");
    if (backToCard && currentOpenCard) { renderKnowledgeCard(currentOpenCard, null); return; }
    const flowExpand = event.target.closest("[data-flow-expand]");
    if (flowExpand && currentOpenCard) {
      openFlowFullscreen();
      return;
    }
    const flowNode = event.target.closest("[data-flow-node]");
    if (flowNode) { showFlowDetail(flowNode); return; }
  });
}
bindCardSectionClicks();

$("#orbitCardListHost").addEventListener("click", (event) => {
  const openRelated = event.target.closest("[data-open-card]");
  if (openRelated) { openCard(event); return; }
  const hostCard = event.target.closest(".knowledge-card");
  if (!hostCard || !hostCard.dataset.cardRef) return;
  const card = cards.find((item) => item.ref === hostCard.dataset.cardRef);
  if (!card) return;
  const saveCard = event.target.closest("[data-save-card]");
  if (saveCard) {
    currentOpenCard = card;
    currentCardSection = null;
    saveCurrentCard();
    if (currentOrbitCardList.length) showOrbitCardList(currentOrbitCardList);
    return;
  }
  const cardUpdate = event.target.closest("[data-card-update]");
  if (cardUpdate) {
    currentOpenCard = card;
    currentCardSection = null;
    openUpdateRequest(card.ref, "whole", card, null);
    return;
  }
  const section = event.target.closest("[data-card-section]");
  if (section) { openListedCard(card, section.dataset.cardSection); return; }
  if (event.target.closest("[data-section-update],[data-card-back],[data-flow-expand],[data-flow-node]")) { openListedCard(card); return; }
});

$("#orbitExpandedOverlay").addEventListener("click", (event) => {
  const openCardBtn = event.target.closest("[data-open-card]");
  if (openCardBtn) { openCard(event); return; }
  const hostCard = event.target.closest(".knowledge-card");
  if (!hostCard || !hostCard.dataset.cardRef) return;
  const card = cards.find((item) => item.ref === hostCard.dataset.cardRef);
  if (!card) return;
  const saveCard = event.target.closest("[data-save-card]");
  if (saveCard) {
    currentOpenCard = card;
    currentCardSection = null;
    saveCurrentCard();
    renderOrbit();
    return;
  }
  const cardUpdate = event.target.closest("[data-card-update]");
  if (cardUpdate) {
    closeExpandedOrbit();
    openUpdateRequest(card.ref, "whole", card, null);
    return;
  }
  const section = event.target.closest("[data-card-section]");
  if (section) {
    closeExpandedOrbit();
    openListedCard(card, section.dataset.cardSection);
    return;
  }
  if (event.target.closest("[data-section-update],[data-card-back],[data-flow-expand],[data-flow-node]")) {
    closeExpandedOrbit();
    openListedCard(card);
    return;
  }
});

$("#savedCardTray").addEventListener("click", (event) => {
  const openSavedTrigger = event.target.closest("[data-open-saved-card]");
  if (openSavedTrigger) { openSavedCard(openSavedTrigger.dataset.openSavedCard); return; }
  const removeSavedTrigger = event.target.closest("[data-remove-saved-card]");
  if (removeSavedTrigger) { removeSavedCard(removeSavedTrigger.dataset.removeSavedCard); return; }
  if (event.target.closest("[data-review-saved-cards]")) { openSavedReview(); return; }
  if (event.target.closest("[data-clear-saved-cards]")) {
    clearSavedCards();
  }
});

$("#savedReviewState").addEventListener("click", (event) => {
  if (event.target.closest("[data-leave-saved-review]")) { leaveSavedReview(); return; }
  if (event.target.closest("[data-add-more-saved-cards]")) { addMoreSavedCards(); return; }
  const removeSavedTrigger = event.target.closest("[data-remove-saved-card]");
  if (removeSavedTrigger) { removeSavedCard(removeSavedTrigger.dataset.removeSavedCard); return; }
  if (event.target.closest("[data-clear-saved-cards]")) { clearSavedCards(); return; }
  const cardUpdate = event.target.closest("[data-review-card-update]");
  if (cardUpdate) {
    const card = savedCards.find((item) => item.ref === cardUpdate.dataset.reviewCardUpdate);
    if (card) openUpdateRequest(card.ref, "whole", card, reviewOpenSections[card.ref] || null);
    return;
  }
  const section = event.target.closest("[data-review-section]");
  if (section) {
    const ref = section.dataset.reviewCardRef;
    reviewOpenSections[ref] = reviewOpenSections[ref] === section.dataset.reviewSection ? null : section.dataset.reviewSection;
    renderSavedCardReview();
    return;
  }
  const flowExpand = event.target.closest("[data-review-flow-expand]");
  if (flowExpand) {
    const card = savedCards.find((item) => item.ref === flowExpand.dataset.reviewFlowExpand);
    if (card) openFlowFullscreen(card);
    return;
  }
  const flowNode = event.target.closest("[data-flow-node]");
  if (flowNode) {
    const reviewCard = flowNode.closest("[data-review-card]");
    if (!reviewCard) return;
    reviewFlowDetails[reviewCard.dataset.reviewCard] = flowNode.dataset.flowNode;
    renderSavedCardReview();
  }
});

$("#treeExpandAll").addEventListener("click", () => {
  const queue = [hierarchy];
  while (queue.length) {
    const node = queue.shift();
    treeExpanded.add(node.id);
    queue.push(...(node.children || []));
  }
  renderTree();
});
$("#treeCollapseAll").addEventListener("click", () => {
  treeExpanded.clear();
  treeExpanded.add("root");
  renderTree();
});

$("#infoContent").addEventListener("click", (event) => {
  const card = event.target.closest("[data-info-open]");
  if (card) openInfoDetail(Number(card.dataset.infoOpen));
});
$$(`[data-close-info]`).forEach((button) => button.addEventListener("click", () => { $("#infoDetailModal").hidden = true; }));
$("#ciTabs").addEventListener("click", (event) => {
  const tab = event.target.closest("[data-ci-tab]");
  if (!tab) return;
  ciTab = tab.dataset.ciTab;
  renderCurrentInfo();
});
$("#ciChangeSector").addEventListener("change", (event) => {
  ciChangeSector = event.target.value;
  ciChangeSubcategory = "all";
  renderCurrentInfo();
});
$("#ciChangeSubcategory").addEventListener("change", (event) => {
  ciChangeSubcategory = event.target.value;
  renderCurrentInfo();
});
$("#ciToggle").addEventListener("click", () => setCiCollapsed(true));
$("#ciReopen").addEventListener("click", () => setCiCollapsed(false));

$("#railToggle").addEventListener("click", () => {
  const collapsed = document.body.classList.toggle("rail-collapsed");
  $("#railToggle").setAttribute("aria-expanded", String(!collapsed));
  $("#railToggle").title = collapsed ? "Expand navigation" : "Collapse navigation";
  if (!$("#orbitState").hidden) window.requestAnimationFrame(renderOrbit);
});

$("#orbitExpand").addEventListener("click", () => openExpandedOrbit());

$("#orbitExpandedOverlay").addEventListener("click", (event) => {
  const back = event.target.closest("[data-orbit-role=back]");
  if (back && orbitPath.length > 1) { orbitPath.pop(); currentOrbitNode = orbitPath[orbitPath.length - 1]; orbitPage = 0; renderOrbit(); return; }
  if (event.target.closest("[data-orbit-role=reset]")) { currentOrbitNode = hierarchy; orbitPath = [hierarchy]; orbitPage = 0; cardReturnPath = []; renderOrbit(); return; }
  const segment = event.target.closest("[data-recentre]");
  if (segment) { recentreTo(segment.dataset.recentre); return; }
  if (event.target.closest("[data-orbit-role=pager-prev]")) { orbitPage--; renderOrbit(); return; }
  if (event.target.closest("[data-orbit-role=pager-next]")) { orbitPage++; renderOrbit(); return; }
  if (event.target.closest("[data-close-orbit-fs]")) { closeExpandedOrbit(true); return; }
});

$("#flowExpandedOverlay").addEventListener("click", (event) => {
  if (event.target.closest("[data-close-flow-fs]")) { closeFlowFullscreen(); return; }
  if (fullscreenFlowDraft) {
    if (event.target.closest("[data-flow-fs-delete-node]")) {
      const id = wfState.flowSelectedNodeId;
      if (!id) return;
      fullscreenFlowDraft.flow.nodes = (fullscreenFlowDraft.flow.nodes || []).filter((node) => node.id !== id);
      fullscreenFlowDraft.flow.edges = (fullscreenFlowDraft.flow.edges || []).filter((edge) => edge.sourceNodeId !== id && edge.targetNodeId !== id);
      wfState.flowSelectedNodeId = (fullscreenFlowDraft.flow.nodes[0] || {}).id || null;
      wfMarkUnsaved(fullscreenFlowDraft);
      renderFlowFullscreenOverlay(true);
      return;
    }
    if (event.target.closest("[data-flow-fs-add-step]")) {
      appendFlowStep(fullscreenFlowDraft.flow, wfState.flowSelectedNodeId || null);
      wfMarkUnsaved(fullscreenFlowDraft);
      renderFlowFullscreenOverlay(true);
      return;
    }
    if (event.target.closest("[data-flow-fs-add-decision]")) {
      addFlowDecision(fullscreenFlowDraft.flow, wfState.flowSelectedNodeId || null);
      wfMarkUnsaved(fullscreenFlowDraft);
      renderFlowFullscreenOverlay(true);
      return;
    }
    if (event.target.closest("[data-flow-fs-add-branch]")) {
      const decision = (fullscreenFlowDraft.flow.nodes || []).find((n) => n.id === wfState.flowSelectedNodeId && n.type === "decision");
      if (!decision) return;
      addFlowBranch(fullscreenFlowDraft.flow, decision.id);
      wfMarkUnsaved(fullscreenFlowDraft);
      renderFlowFullscreenOverlay(true);
      return;
    }
  }
  const zoom = event.target.closest("[data-flow-fs-zoom]");
  if (zoom && fullscreenFlowCard) { applyFlowZoom(zoom.dataset.flowFsZoom); return; }
  const layoutNode = event.target.closest("[data-wf-flow-select]");
  if (layoutNode && fullscreenFlowDraft) {
    wfState.flowSelectedNodeId = layoutNode.dataset.wfFlowSelect;
    const canvas = $("#flowExpandedOverlay [data-flow-fs-canvas]");
    canvas.querySelectorAll("[data-wf-flow-select]").forEach((button) => button.classList.toggle("is-selected", button.dataset.wfFlowSelect === layoutNode.dataset.wfFlowSelect));
    syncFlowFullscreenTools();
    renderFlowFullscreenDetail();
    return;
  }
  const node = event.target.closest("[data-flow-node]");
  if (node) {
    wfState.flowSelectedNodeId = node.dataset.flowNode;
    if (fullscreenFlowDraft) {
      const canvas = $("#flowExpandedOverlay [data-flow-fs-canvas]");
      canvas.querySelectorAll(".flow-node").forEach((b) => b.classList.toggle("is-selected", b.dataset.flowNode === node.dataset.flowNode));
      syncFlowFullscreenTools();
      renderFlowFullscreenDetail();
      return;
    }
    showFlowDetail(node, $("#flowFsNodeDetail"));
    return;
  }
});

$("#flowExpandedOverlay").addEventListener("input", (event) => {
  if (!fullscreenFlowDraft) return;
  const flowTitle = event.target.closest("[data-flow-fs-title]");
  if (flowTitle) {
    fullscreenFlowDraft.flow.title = flowTitle.value;
    $("#flowFsHeading").textContent = flowTitle.value || "Flow";
    wfMarkUnsaved(fullscreenFlowDraft);
    return;
  }
  const edgeLabel = event.target.closest("[data-wf-edge-label]");
  if (edgeLabel) {
    const edge = fullscreenFlowDraft.flow.edges[Number(edgeLabel.dataset.wfEdgeLabel)];
    if (edge) { edge.label = edgeLabel.value; wfMarkUnsaved(fullscreenFlowDraft); }
    return;
  }
  const node = selectedFullscreenFlowNode();
  if (!node) return;
  const nodeTitle = event.target.closest("[data-flow-fs-node-title]");
  if (nodeTitle) {
    node.title = nodeTitle.value;
    const canvas = $("#flowExpandedOverlay [data-flow-fs-canvas]");
    $$('[data-flow-node]', canvas).filter((button) => button.dataset.flowNode === node.id).forEach((button) => {
      button.textContent = node.title || "Untitled";
    });
    $$('[data-wf-flow-select]', canvas).filter((button) => button.dataset.wfFlowSelect === node.id).forEach((button) => {
      const title = button.querySelector("strong");
      if (title) title.textContent = node.title || "Untitled";
    });
    const graph = canvas.querySelector("[data-flow-fs-layout-canvas]");
    if (graph) bakeFlowGeometry(graph);
    wfMarkUnsaved(fullscreenFlowDraft);
    return;
  }
  const branchLabel = event.target.closest("[data-flow-fs-branch-label]");
  if (branchLabel) {
    const edge = (fullscreenFlowDraft.flow.edges || []).find((item) => item.targetNodeId === node.id && String(item.label || "").trim() !== "");
    if (!edge) return;
    edge.label = branchLabel.value;
    const canvas = $("#flowExpandedOverlay [data-flow-fs-canvas]");
    $$('[data-flow-branch-node]', canvas).filter((label) => label.dataset.flowBranchNode === node.id).forEach((label) => {
      label.textContent = branchLabel.value || "Branch";
    });
    wfMarkUnsaved(fullscreenFlowDraft);
    return;
  }
  const nodeDetail = event.target.closest("[data-flow-fs-node-detail]");
  if (nodeDetail) {
    node.detail = nodeDetail.value;
    const canvas = $("#flowExpandedOverlay [data-flow-fs-canvas]");
    $$('[data-wf-flow-select]', canvas).filter((button) => button.dataset.wfFlowSelect === node.id).forEach((button) => {
      let detail = button.querySelector("small");
      if (!detail && node.detail) { detail = document.createElement("small"); button.appendChild(detail); }
      if (detail) detail.textContent = node.detail;
    });
    const graph = canvas.querySelector("[data-flow-fs-layout-canvas]");
    if (graph) bakeFlowGeometry(graph);
    wfMarkUnsaved(fullscreenFlowDraft);
  }
});

$$(`[data-choose-files]`).forEach((button) => button.addEventListener("click", () => {
  selectedFileKind = button.dataset.chooseFiles;
  $("#filePicker").click();
}));

$("#filePicker").addEventListener("change", (event) => {
  if (event.target.files.length) {
    if (selectedFileKind === "wf-source") { void addWorkflowSourceFiles(event.target.files); }
    else if (selectedFileKind === "wf-attachment") addWorkflowAttachmentFiles(event.target.files);
    else addFiles(selectedFileKind, event.target.files);
  }
  event.target.value = "";
});

$$(`[data-drop-zone]`).forEach((zone) => {
  zone.addEventListener("dragover", (event) => { event.preventDefault(); zone.classList.add("is-dragging"); });
  zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
  zone.addEventListener("drop", (event) => {
    event.preventDefault();
    zone.classList.remove("is-dragging");
    addFiles(zone.dataset.fileKind, event.dataTransfer.files);
  });
});

$$(`[data-requires-privacy]`).forEach((button) => button.addEventListener("click", () => {
  const check = document.getElementById(button.dataset.requiresPrivacy);
  if (!check.checked) {
    showToast("Complete the confidentiality confirmation first");
    check.focus();
    return;
  }
  const label = (button.textContent || "").trim();
  if (label === "Create drafts") {
    try {
      const intakePanel = document.querySelector('[data-view-panel="intake"]');
      const groupSel = intakePanel ? intakePanel.querySelector('select') : null;
      const refInput = intakePanel ? intakePanel.querySelector('input[placeholder*="KH-"]') : null;
      const groupMode = groupSel ? groupSel.value : "One card";
      const existingRef = refInput ? (refInput.value || "").trim() : "";
      const files = (typeof queuedFiles !== "undefined" && queuedFiles.intake) ? queuedFiles.intake.slice() : [];
      const isUpdate = groupMode.includes("Update") && existingRef;
      const draft = {
        id: (typeof nextWorkflowId === "function" ? nextWorkflowId("MD") : ("MD-" + Date.now())),
        status: "MANAGER_DRAFT",
        type: isUpdate ? "UPDATE_CARD" : "NEW_CARD",
        targetCardRef: isUpdate ? existingRef : "",
        baseVersion: 0,
        baseHierarchyPath: "",
        resolvedHierarchyPath: isUpdate ? ("Update: " + existingRef) : "Unassigned (set in editor)",
        sourceRequestIds: [],
        proposedTitle: isUpdate ? ("Update for " + existingRef) : ("New draft from intake (" + (files.length||0) + " file(s))"),
        proposedSummary: "Draft created from Manager Intake Tray. Add details in the editor.",
        sourceSections: {
          "INTAKE": {
            title: isUpdate ? ("Update " + existingRef) : "Intake draft",
            summary: "Created from intake tray.",
            attachments: files.map(f => ({ name: f.name, size: f.size, extension: f.extension, label: f.label || "Supporting" })),
            textSections: [],
            tables: [], flows: [], relatedCards: []
          }
        },
        conflicts: [],
        noteToManager: "Created via Intake Tray (group: " + groupMode + ").",
        effectiveDate: "immediate",
        effectiveDateValue: "",
        createdBy: (typeof CURRENT_MANAGER !== "undefined" ? CURRENT_MANAGER : "Manager"),
        createdAt: (typeof wfNow === "function" ? wfNow() : new Date().toISOString()),
        updatedAt: (typeof wfNow === "function" ? wfNow() : new Date().toISOString()),
      };
      if (typeof ManagerDraftRepository !== "undefined" && ManagerDraftRepository.insert) {
        ManagerDraftRepository.insert(draft);
      } else {
        try { const key="kh.workflow.managerDrafts.v1"; const list=JSON.parse(localStorage.getItem(key)||"[]"); list.push(draft); localStorage.setItem(key, JSON.stringify(list)); } catch(e){}
      }
      if (typeof queuedFiles !== "undefined") queuedFiles.intake = [];
      if (typeof renderFileQueue === "function") renderFileQueue("intake");
      showToast("Draft created: " + draft.id + ". Open Draft Queue to edit.");
      // switch to drafts view
      if (typeof activateView === "function") activateView("drafts");
    } catch (e) {
      console.error(e);
      showToast("Could not create draft from intake.");
    }
    return;
  }
  showToast("Request submitted to Agent Requests");
}));

$("#selectReady").addEventListener("change", (event) => $$(".ready-checkbox").forEach((checkbox) => { checkbox.checked = event.target.checked; }));
$("#publishSelected").addEventListener("click", () => {
  const count = $$(".ready-checkbox").filter((checkbox) => checkbox.checked).length;
  showToast(count ? `${count} ready draft${count === 1 ? "" : "s"} selected for publish confirmation` : "Select at least one ready draft");
});

$$(`[data-reject]`).forEach((button) => button.addEventListener("click", () => { $("#rejectModal").hidden = false; $("#rejectReason").focus(); }));
$$(`[data-close-modal]`).forEach((button) => button.addEventListener("click", () => { $("#rejectModal").hidden = true; wfRejectRequestId = null; }));
$("#confirmReject").addEventListener("click", () => confirmReject());

$$(`[data-life]`).forEach((tab) => tab.addEventListener("click", () => {
  $$(`[data-life]`).forEach((item) => item.classList.toggle("is-active", item === tab));
  renderLifecycle(tab.dataset.life);
}));

window.addEventListener("resize", () => {
  if (expandedOrbitOpen || !$("#orbitState").hidden) renderOrbit();
  if (flowFullscreen && lastFlowZoomAction === "fit") fitFlowTarget();
  if (!$("#savedReviewState").hidden) renderSavedCardReview();
});

HierarchyManager.init();
renderCurrentInfo();
renderLifecycle();
renderTree();
updateWorkspaceChrome();
renderSavedCards();
renderOrbit();
window.requestAnimationFrame(() => {
  populateSectorDropdown();
  bindOrbitHierarchySelectors();
  renderOrbit();
});
initBlueWave();

function initBlueWave() {
  const canvas = $("#blueWave");
  if (!canvas || typeof canvas.getContext !== "function") return;
  const ctx = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bands = [
    { amp: 42, freq: 0.0034, speed: 0.011, base: 0.62, color: "rgba(255, 255, 255, 0.09)" },
    { amp: 34, freq: 0.0019, speed: -0.008, base: 0.76, color: "rgba(255, 255, 255, 0.13)" },
    { amp: 28, freq: 0.005, speed: 0.015, base: 0.5, color: "rgba(7, 89, 191, 0.12)" },
  ];
  let width = 0;
  let height = 0;
  let phase = 0;
  let rafId = 0;
  const resize = () => {
    const dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.max(1, width * dpr);
    canvas.height = Math.max(1, height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    bands.forEach((band) => {
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 6) {
        const y = height * band.base + Math.sin(x * band.freq + phase * band.speed) * band.amp;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = band.color;
      ctx.fill();
    });
    if (reduced) return;
    phase = (phase + 1) % 6000;
    rafId = window.requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener("resize", resize);
  draw();
}

function buildSimulatedNode(childCount, cardCount, name) {
  const label = name || "Simulated topic";
  const children = Array.from({ length: childCount }, (_, index) => ({
    id: `sim-child-${index + 1}`,
    name: `${label} child ${index + 1}`,
    level: "Topic",
    count: 1,
    children: [],
  }));
  const simCards = Array.from({ length: cardCount }, (_, index) => ({
    ref: `SIM-${String(index + 1).padStart(4, "0")}`,
    title: `Simulated approved card ${index + 1}`,
    path: label,
    keywords: ["simulation", "validation"],
    summary: "Simulated approved card used to validate Orbit layout and terminal states.",
    version: 1,
    updatedLabel: "Updated 01 Sep 2026, 08:00 GST",
    approvedBy: "Demo Manager",
    sections: {
      atAGlance: { effectiveFrom: "01 Sep 2026, 08:00 GST", lastReviewed: "01 Sep 2026, 08:00 GST", content: "Simulated summary" },
      flow: { title: "Simulated flow", path: [
        { id: "s1", title: "Begin", decision: false },
        { id: "s2", title: "Decide", decision: true, detail: "Simulated decision" },
        { id: "s3", title: "Close", decision: false },
      ], branches: { s2: [
        { id: "b1", label: "Yes", title: "Approve", decision: false },
        { id: "b2", label: "No", title: "Re-route", decision: false },
      ] } },
    },
  }));
  return {
    id: "sim-root",
    name: label,
    level: "Topic",
    simulated: true,
    count: Math.max(childCount, cardCount, 1),
    children,
    simCards,
  };
}

function applyHashState() {
  const parts = (window.location.hash || "").replace(/^#/, "").split("&");
  const state = (parts[0] || "").trim();
  const params = {};
  parts.forEach((part) => {
    const [key, ...rest] = part.split("=");
    if (key && rest.length) params[key.trim()] = rest.join("=");
  });
  if (params.rail === "1") document.body.classList.add("rail-collapsed");
  if (!state || state === "agent") return;
  if (state === "manager") {
    if (currentWorkspace !== "manager") setWorkspace("manager");
    const targetView = params.view && managerViews.has(params.view) ? params.view : "manager";
    activateView(targetView);
    if (targetView === "tree") {
      if (params.expand) params.expand.split(",").forEach((id) => treeExpanded.add(id.trim()));
      renderTree();
    }
    return;
  }
  if (state === "submit") {
    if (currentWorkspace !== "agent") setWorkspace("agent");
    openSubmit(params.mode === "update" ? "update" : "new", params.ref || "", params.target || "whole");
    return;
  }
  if (state === "search") {
    const query = (params.q || "").trim();
    if (!query) return;
    currentWorkspace = "agent";
    updateWorkspaceChrome();
    activateView("home");
    runSearch(query);
    return;
  }
  if (state === "info") {
    if (params.tab && ciTabDefs.some((tab) => tab.key === params.tab)) ciTab = params.tab;
    renderCurrentInfo();
    if (params.collapse === "1") setCiCollapsed(true);
  else if (window.matchMedia && window.matchMedia("(max-width: 980px)").matches) setCiCollapsed(true);
    if (params.i !== undefined) openInfoDetail(clamp(Number(params.i) || 0, 0, Math.max(ciItems.length - 1, 0)));
    return;
  }
  if (state === "simulate") {
    const childCount = Math.max(0, Number(params.children === undefined ? "8" : params.children) || 0);
    const cardCount = Math.max(0, Number(params.cards) || 0);
    currentOrbitNode = buildSimulatedNode(childCount, cardCount, params.name);
    orbitPath = [currentOrbitNode];
    orbitPage = 0;
    topicPage = 0;
    topicQuery = "";
    renderOrbit();
    if (params.fs === "1") openExpandedOrbit();
    return;
  }
if (state === "card") {
    const cardRef = params.ref || "KH-0184";
    const card = cards.find((item) => item.ref === cardRef);
    if (!card) return;
    cardOrigin = params.from === "search" ? "search" : "orbit";
    openOriginCard(card, params.section || null);
    if (params.fs === "1" && card.sections.flow) openFlowFullscreen();
    return;
  }
  const found = findNode(hierarchy, state, []);
  if (found) {
    currentOrbitNode = found.node;
    orbitPath = found.path;
    orbitPage = 0;
    renderOrbit();
    if (params.fs === "1") openExpandedOrbit();
  }
}

applyHashState();

// ============================================================================
// STAGE 1 · REAL KNOWLEDGE WORKFLOW
// Agent Draft -> Submit for Review -> Manager Requests -> Manager Draft | Reject
// ============================================================================

// ---- Convenience builders ----
// Stable proposed-card identity. Every proposed card gets ONE stable internal id
// (PC-TEMP-####) at creation that never changes for the life of the Agent Draft,
// even when files move between cards or a card is removed/renumbered. Display
// numbering (Card 1 / Card 2 ·) is derived from array position and may change.
let __pcSeq = 0;
function nextProposedCardId() {
  __pcSeq += 1;
  return "PC-TEMP-" + String(__pcSeq).padStart(4, "0");
}

// One empty PROPOSED CARD within a batch. Each uploaded evidence file seeds its own
// proposed card by default; several files may later be grouped into one card.
function createEmptyProposedCard() {
  return {
    localId: nextProposedCardId(),
    evidenceFileIds: [], // id -> entry in wfState.draft.evidenceFiles
    primaryEvidenceFileId: "", // seeds the proposed Card title; edit remains manual
    title: "", // proposed Card title (prefilled from a clean primary filename; editable)
    hierarchyPath: [], // array of { id, name }
    hierarchyPathLabel: "",
    titleDerivedTerms: [], // live candidates regenerated whenever the title changes
    matchingTerms: [], // active relevance/match terms (removable, addable)
    keywordProvenance: {}, // term -> TITLE_DERIVED | HIERARCHY_SELECTED | MANUAL | NEW_KEYWORD_PROPOSAL
    suppressedTitleTerms: [], // title-derived terms the Agent explicitly removed (not reinserted while title still contains them)
    proposedCardKeywords: [], // CARRY-through: terms confirmed as proposed Card keywords in Build
    suggestedNewKeywords: [], // NEW terms pending Manager review
    suggestedTopic: null, // { parentNodeId, proposedName }
    matchingKeywords: [], // name kept from single-card only; regenerated at match time
    textSections: [], // primary { id, heading, content, order, primary } + flexible additional sections
    tables: [], // repeatable structured table sections; table remains a legacy first-item mirror
    flows: [], // repeatable structured flow sections; flow remains a legacy first-item mirror
    table: null, // { columns, rows, title }
    flow: null, // { title, nodes, edges }
    attachments: [], // AttachmentMetadata[]
    relatedCards: [], // RelatedCardSuggestion[]
    noteToManager: "",
    setupStatus: "needs-setup", // needs-setup | needs-title | needs-hierarchy | ready | confirmed
    buildStatus: "not-built", // not-built | built
    matchCache: null, // { exact, related, counts, holders } from the last Find-related on THIS card
    searched: false,
  };
}

// The outer Agent Draft becomes a submission/batch workspace: ONE draft record
// holds multiple proposedCards plus the shared evidence-file pool.
function createEmptyAgentDraft(type) {
  const draft = {
    id: nextWorkflowId("AD"),
    type, // "NEW_CARD" | "UPDATE_CARD"
    status: "AGENT_DRAFT",
    createdAt: wfNow(),
    updatedAt: wfNow(),
    origin: null, // { ref, target, card, section }
    step: "setup",
    saveState: "unsaved", // unsaved | saving | saved
    savedAt: "",
    savedLabel: "",
    batchId: "", // submissionBatchId (SB-####) allocated at submit time
    submissionBatchId: "",
    evidenceFiles: [], // shared file pool: { id, name, size, extension, sourceTypeApplied }
    proposedCards: [], // per-card configs
    currentCardIndex: 0, // which proposed card is being configured/built
    setupPhase: "upload", // upload (file grouping) | configure (per-card setup)
    privacyConfirmedAt: "",
    parentRequestId: "",
    previousRequest: null,
    // Single-card convenience mirrors kept for the preserved single-card submission path
    // (update workflow, and single-card batches) so managers still read the same shape.
    targetCardRef: "",
    baseVersion: 0,
    baseHierarchyPath: "",
    sectionChanges: {},
    sectionDrafts: {},
    effectiveDate: "immediate",
    effectiveDateValue: "",
  };
  return draft;
}

// ============ Batch helpers ============

function wfBatch() { return wfState.draft; }

function wfEvidenceFiles() { return (wfBatch() && wfBatch().evidenceFiles) || []; }

function wfProposedCards() { return (wfBatch() && wfBatch().proposedCards) || []; }

// The currently-selected proposed card (the one being configured / built).
// Selection is by STABLE localId when set, falling back to the numeric index so
// saved/older drafts still resolve after a removal or renumber.
function wfCurrentCard() {
  const cards = wfProposedCards();
  if (wfState.currentCardId) {
    const byId = cards.find((pc) => pc.localId === wfState.currentCardId);
    if (byId) { wfState.currentCardIndex = cards.indexOf(byId); return byId; }
  }
  const c = cards[wfState.currentCardIndex] || cards[0] || null;
  if (c) { wfState.currentCardIndex = cards.indexOf(c); wfState.currentCardId = c.localId; }
  return c;
}

// Select a proposed card by display index; keeps the stable id in sync.
function wfSelectCardIndex(i) {
  const cards = wfProposedCards();
  if (!cards.length) { wfState.currentCardIndex = 0; wfState.currentCardId = null; return 0; }
  const idx = Math.max(0, Math.min(i, cards.length - 1));
  wfState.currentCardIndex = idx;
  wfState.currentCardId = cards[idx].localId;
  return idx;
}

// Select a proposed card by its STABLE localId (robust to renumber/removal).
function wfSelectCardById(localId) {
  const cards = wfProposedCards();
  const idx = cards.findIndex((pc) => pc.localId === localId);
  if (idx >= 0) { wfState.currentCardIndex = idx; wfState.currentCardId = cards[idx].localId; return idx; }
  return wfSelectCardIndex(wfState.currentCardIndex);
}

function wfPrimarySection(draft) {
  let primary = (draft.textSections || []).find((section) => section.primary);
  if (!primary) {
    primary = (draft.textSections || [])[0] || { id: workflowUuid(), heading: "What is it?", content: "", order: 0, primary: true };
    primary.primary = true;
    if (!draft.textSections.length) draft.textSections = [primary];
  }
  return primary;
}

function wfPrimaryContent(draft) {
  return wfPrimarySection(draft).content || "";
}

function hierarchyPathFromDraft(draft) {
  return (draft.hierarchyPath || []).filter((n) => n.id !== "root").map((n) => n.name).join(" / ");
}

const CURRENT_AGENT = "Demo Agent";
const CURRENT_MANAGER = "Demo Manager";

function wfAudit(eventType, fields) {
  AuditRepository.record({
    eventType,
    actor: fields.actor || CURRENT_AGENT,
    requestId: fields.requestId || "",
    draftId: fields.draftId || "",
    cardRef: fields.cardRef || "",
    sector: fields.sector || "",
    hierarchyPath: fields.hierarchyPath || "",
    metadata: fields.metadata || {},
  });
}

function wfSectorFromPathLabel(label) {
  if (!label) return "";
  const first = label.split("/").map((s) => s.trim())[0] || "";
  const node = hierarchy.children.find((c) => c.name.toLowerCase() === first.toLowerCase());
  return node ? node.id : "";
}

// ---- Deterministic matching helpers (no AI) ----
function wfNormalize(value) {
  return KnowledgeSearch.normalize(value);
}

function wfTokens(value) {
  return KnowledgeSearch.tokens(value);
}

function sharedKeywords(a, b) {
  const setB = new Set(wfTokens(b));
  return wfTokens(a).filter((token) => setB.has(token));
}

function similarTopicMatches(proposedName) {
  const nameTokens = wfTokens(proposedName);
  const matches = [];
  const walk = (node, path) => {
    const nodeTokens = wfTokens(node.name);
    const shared = new Set([...nameTokens].filter((t) => nodeTokens.includes(t)));
    if (nameTokens.length && shared.size > 0 && node.id !== "root") {
      matches.push({
        level: node.level,
        name: node.name,
        path: [...path, node.name].join(" / "),
        shared: [...shared],
        nodeId: node.id,
      });
    }
    getAgentVisibleChildren(node.id).forEach((child) => walk(child, [...path, node.name]));
  };
  walk(hierarchy, []);
  return matches.slice(0, 8);
}

function similarCardsByTokens(proposed) {
  const sourceText = proposed.sourceTitle || proposed.title || "";
  return cards.map((card) => {
    const cardText = wfNormalize(`${card.title} ${card.path} ${(card.keywords || []).join(" ")}`);
    const shared = sharedKeywords(`${card.title} ${card.path} ${(card.keywords || []).join(" ")}`, `${sourceText} ${(proposed.keywords || []).join(" ")}`);
    let score = 0;
    if (card.title && sourceText) {
      if (wfNormalize(card.title) === wfNormalize(sourceText)) score += 30;
      else if (shared.length) score += shared.length * 8;
    }
    if (proposed.targetCardRef === card.ref) score += 40;
    const pathTokens = wfTokens(proposed.hierarchyPathLabel || "");
    if (pathTokens.length && pathTokens.every((t) => wfNormalize(card.path).includes(t))) score += 12;
    if (score > 0) return { card, score, shared };
    return null;
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 5);
}

// ============================================================================
// KNOWLEDGE CONTEXT (replaces the generic "Existing Knowledge" panel)
// Deterministic only. Uses source filename/title, selected hierarchy path,
// approved card titles, keywords, and indexed card content.
// ============================================================================

function cardIsInBranch(card, nodeId) {
  return KnowledgeSearch.inScope(card, nodeId || "root");
}

// Matched terms grouped per card, then grouped into EXACT vs RELATED with a
// deterministic N-of-M ratio. EXACT requires a complete match (all active terms),
// with at least 2 distinct active terms, OR an effectively identical proposal title.
function knowledgeContext(draft, nodeId) {
  const terms = KnowledgeSearch.tokens((draft.matchingTerms || []).join(" "));
  const ranked = KnowledgeSearch.search({ queryTokens: terms, scopeHierarchyNodeId: nodeId || "root", cards });
  const results = ranked.map((r) => ({
    card: r.card, matchedTerms: r.matchedTokens, queryTerms: terms, totalActive: terms.length,
    matchedCount: r.matchedTokens.length, ratio: r.matchedTokens.length / terms.length,
    exact: r.match.type === "direct", isExactTitle: r.exactTitle, allMatch: r.matchedTokens.length === terms.length,
    locations: r.locations, pathSeq: r.card.path, inBranch: true,
    otherKeywords: (r.card.keywords || []).filter((k) => !KnowledgeSearch.tokens(k).every((t) => r.matchedTokens.includes(t))),
  }));
  const counts = Object.fromEntries(terms.map((t) => [t, 0]));
  const holders = Object.fromEntries(terms.map((t) => [t, []]));
  results.forEach((r) => r.matchedTerms.forEach((t) => { counts[t]++; holders[t].push(r.card); }));
  return { exact: results.filter((r) => r.exact), related: results.filter((r) => !r.exact), terms, total: terms.length, _counts: { counts, holders } };
}


// Approved keyword suggestions relevant to the current hierarchy path (deterministic).
// ---- Workflow state ----
wfState = {
  step: "setup", // setup | sections | build | overview | saved | index
  type: "new", // new | update
  mode: "create", // create | resume | edit | revise
  draft: null, // the BATCH container (submission workspace) with proposedCards[]
  currentCardIndex: 0, // which proposed card is currently being configured/built
  currentCardId: null, // STABLE proposedCard.localId of the currently selected card; selection is by id, not display position
  list: [],
  statusFilter: "all",
  searchQuery: "",
  targetCard: null,
  selectedSections: new Set(),
  sectionDrafts: {},
  updateOrigin: null,
  updateComposing: false, // update requests run in the card-based composer (setup) instead of split sections/build/overview steps
  relatedSetupSuggestions: [],
  flowSelectedNodeId: null,
  currentFlowForBake: null,
  lastFlowBaseOffsets: null,
};

function setWorkspaceAgent() {
  if (currentWorkspace !== "agent") setWorkspace("agent");
}

function managerOnly() {
  if (currentWorkspace !== "manager") {
    showToast("Switch to Manager View to open this workspace");
    return false;
  }
  return true;
}

function initStage1Workflow() {
  renderWFAll();
  updatePendingHeader();
}

// Global navigation delegation: Back / Close / Done / flow-modal close must stay
// clickable on every screen even if an individual render missed its bind.
document.addEventListener("click", (e) => {
  if (e.defaultPrevented) return;
  const back = e.target.closest("[data-wf-back]");
  if (back) { e.preventDefault(); wfBack(); return; }
  const close = e.target.closest("[data-wf-close]");
  if (close) { e.preventDefault(); wfCloseToHome(); return; }
  const done = e.target.closest("[data-wf-done]");
  if (done) { e.preventDefault(); wfCloseToHome(); return; }
  const closeFlow = e.target.closest("[data-wf-flow-modal-close]");
  if (closeFlow) { e.preventDefault(); closeFlowModal(); return; }
});

initStage1Workflow();

// ============================================================================
// PENDING REQUESTS (shared by Agents and Managers)
// ============================================================================

function pendingRequests() {
  return RequestRepository.loadAll().filter((r) => r.status === "SUBMITTED" || r.status === "IN_REVIEW");
}

function updatePendingHeader() {
  const count = pendingRequests().length;
  const span = $("#pendingCount");
  if (span) span.textContent = String(count);
  const draftsSpan = $("#draftsCount");
  if (draftsSpan) draftsSpan.textContent = String(AgentDraftRepository.loadAll().length);
}

function openPendingRequests() {
  activateView("pending");
}

function openAgentDrafts() {
  setWorkspaceAgent();
  activateView("agentdrafts");
}

function agentDraftPathLabel(d) {
  return d.hierarchyPathLabel || ((d.proposedCards && d.proposedCards[0] && d.proposedCards[0].hierarchyPathLabel) || "") || d.baseHierarchyPath || "";
}

function agentDraftTitle(d) {
  const first = d.proposedCards && d.proposedCards[0];
  if (first && first.title) return first.title;
  const label = agentDraftPathLabel(d);
  if (label) return label.split(" / ").pop().trim();
  return d.type === "UPDATE_CARD" ? (d.targetCardRef || d.id) : d.id;
}

function agentDraftStageLabel(step) {
  const map = { setup: "Setup", sections: "Sections", build: "Build", overview: "Ready to submit", source: "Setup" };
  return map[step] || step || "Setup";
}

function agentDraftStatusText(d) {
  if (d.status && d.status !== "AGENT_DRAFT") return statusLabel(d.status);
  if (d.savedAt) return d.savedLabel || "Saved";
  return "Not saved yet";
}

function renderAgentDrafts() {
  const host = $("#agentDraftsPanel");
  if (!host) return;
  const drafts = AgentDraftRepository.loadAll().slice().sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""));
  const f = agentDraftsState.filter;

  const sectors = getAgentVisibleHierarchy();

  const filtered = drafts.filter((d) => {
    const label = agentDraftPathLabel(d);
    const sector = wfSectorFromPathLabel(label);
    if (f.sector !== "all" && sector !== f.sector) return false;
    if (f.node !== "all" && !label.includes(hierarchyNodePathLabel(f.node))) return false;
    if (f.type !== "all" && d.type !== f.type) return false;
    if (f.stage !== "all") {
      const stageKey = (d.step === "overview" || d.step === "review") ? "overview" : (d.step === "build" || d.step === "sections") ? "build" : "setup";
      if (stageKey !== f.stage) return false;
    }
    return true;
  });

  const sectorOpts = `<option value="all">All sectors</option>${sectors.map((s) => `<option value="${escapeHtml(s.id)}" ${f.sector === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`).join("")}`;
  const nodeOpts = subcategoryOptionsHtml(f.sector, f.node);
  const typeOpts = ["all", "NEW_CARD", "UPDATE_CARD"].map((t) => `<option value="${t}" ${f.type === t ? "selected" : ""}>${t === "all" ? "All types" : t === "NEW_CARD" ? "New card" : "Update existing"}</option>`).join("");
  const stageOpts = ["all", "setup", "build", "overview"].map((s) => `<option value="${s}" ${f.stage === s ? "selected" : ""}>${s === "all" ? "All stages" : agentDraftStageLabel(s)}</option>`).join("");

  const rowsHtml = filtered.length ? filtered.map((d) => `
    <div class="draft-row wf-request-row">
      <span class="type-label">${d.type === "UPDATE_CARD" ? "Update" : "New"}</span>
      <span class="wf-request-main">
        <strong>${escapeHtml(d.id)}${d.type === "UPDATE_CARD" && d.targetCardRef ? ` · ${escapeHtml(d.targetCardRef)}` : ""}</strong>
        <small>${escapeHtml(agentDraftTitle(d))}</small>
        <small>${escapeHtml(agentDraftPathLabel(d) || "No hierarchy path yet")}</small>
        <small>Stage: ${escapeHtml(agentDraftStageLabel(d.step))} · ${(d.proposedCards || []).length} card${(d.proposedCards || []).length === 1 ? "" : "s"} · ${(d.evidenceFiles || []).length} source file${(d.evidenceFiles || []).length === 1 ? "" : "s"}</small>
      </span>
      <span class="wf-request-side">
        <small>${escapeHtml(agentDraftStatusText(d))}</small>
        <small>Updated ${escapeHtml(wfDisplayTime(d.updatedAt))}</small>
      </span>
      <span class="status ready">Draft</span>
      <div class="action-row">
        <button class="button" type="button" data-wf-draft-resume="${escapeHtml(d.id)}">Resume →</button>
        <button class="button button-quiet" type="button" data-wf-draft-delete="${escapeHtml(d.id)}">Delete</button>
      </div>
    </div>`).join("") : `<p class="empty-state">${drafts.length ? "No saved drafts match the current filters." : "You have no saved drafts yet. Start a new card and choose “Save draft” at any time to keep it here, private until you submit for review."}</p>`;

  host.innerHTML = `
    <div class="page-heading inline-page-heading">
      <div><span class="eyebrow">Agent Page</span><h1>My Drafts</h1><p>Private saved submissions. Resume or delete anytime · drafts are only visible to Managers once you submit them for review.</p></div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-drafts-back>← Back to Knowledge Hub</button></div>
    </div>
    <div class="list-toolbar wf-request-toolbar">
      <div class="wf-filter-row">
        <select data-wf-dsector aria-label="Filter by sector">${sectorOpts}</select>
        <select data-wf-dnode aria-label="Filter by subcategory">${nodeOpts}</select>
        <select data-wf-dtype aria-label="Filter by type">${typeOpts}</select>
        <select data-wf-dstage aria-label="Filter by stage">${stageOpts}</select>
      </div>
    </div>
    <div class="surface list-surface">${rowsHtml}</div>`;
  bindAgentDraftsList(host);
}

function bindAgentDraftsList(host) {
  $$("[data-wf-dsector]", host).forEach((s) => s.addEventListener("change", () => { agentDraftsState.filter.sector = s.value; agentDraftsState.filter.node = "all"; renderAgentDrafts(); }));
  $$("[data-wf-dnode]", host).forEach((s) => s.addEventListener("change", () => { agentDraftsState.filter.node = s.value; renderAgentDrafts(); }));
  $$("[data-wf-dtype]", host).forEach((s) => s.addEventListener("change", () => { agentDraftsState.filter.type = s.value; renderAgentDrafts(); }));
  $$("[data-wf-dstage]", host).forEach((s) => s.addEventListener("change", () => { agentDraftsState.filter.stage = s.value; renderAgentDrafts(); }));
  $$("[data-wf-drafts-back]", host).forEach((b) => b.addEventListener("click", () => { wfCloseToHome(); }));
  $$("[data-wf-draft-resume]", host).forEach((b) => b.addEventListener("click", () => { openResumeDraft(b.dataset.wfDraftResume); }));
  $$("[data-wf-draft-delete]", host).forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.wfDraftDelete;
    const draft = AgentDraftRepository.findById(id);
    if (!draft) return;
    const title = escapeHtml(agentDraftTitle(draft));
    if (!window.confirm(`Delete draft ${id} “${title}”? This cannot be undone.`)) return;
    AgentDraftRepository.deleteById(id);
    updatePendingHeader();
    renderAgentDrafts();
    showToast(`Draft ${id} deleted`);
  }));
}

function pendingRequestPath(r) {
  return HierarchyManager.pathFor(r);
}

// Pending Requests batch context: a group of Requests created by one Agent
// submission (one SB-####) is shown quietly on each row; filters/actions stay
// per-Request for the existing Manager Stage-1 functions.
function batchSummaryFor(r) {
  if (!r.submissionBatchId) return "";
  const all = RequestRepository.loadAll().filter((x) => x.submissionBatchId === r.submissionBatchId);
  if (all.length <= 1) return "";
  return `<small class="wf-batch-context">Batch ${escapeHtml(r.submissionBatchId)} · ${all.length} Cards${r.submissionIndex != null ? ` · Card ${r.submissionIndex + 1}` : ""}</small>`;
}

function renderPendingRequests() {
  const host = $("#pendingPanel");
  if (!host) return;
  const requests = pendingRequests().slice().sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""));
  const f = pendingState.filter;

  const agents = [...new Set(requests.map((r) => (r.submitter || "Unknown").trim()).filter(Boolean))].sort();
  const sectors = getAgentVisibleHierarchy();

  const filtered = requests.filter((r) => {
    if (f.agent !== "all" && (r.submitter || "").trim() !== f.agent) return false;
    const sector = wfSectorFromPathLabel(pendingRequestPath(r));
    if (f.sector !== "all" && sector !== f.sector) return false;
    if (f.node !== "all" && !pendingRequestPath(r).includes(hierarchyNodePathLabel(f.node))) return false;
    if (f.type !== "all" && r.type !== f.type) return false;
    if (f.status !== "all" && r.status !== f.status) return false;
    return true;
  });

  const isManager = currentWorkspace === "manager";
  const agentOpts = `<option value="all">All agents</option>${agents.map((a) => `<option value="${escapeHtml(a)}" ${f.agent === a ? "selected" : ""}>${escapeHtml(a)}</option>`).join("")}`;
  const sectorOpts = `<option value="all">All sectors</option>${sectors.map((s) => `<option value="${escapeHtml(s.id)}" ${f.sector === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`).join("")}`;
  const nodeOpts = subcategoryOptionsHtml(f.sector, f.node);
  const typeOpts = ["all", "NEW_CARD", "UPDATE_CARD"].map((t) => `<option value="${t}" ${f.type === t ? "selected" : ""}>${t === "all" ? "All types" : t === "NEW_CARD" ? "New card" : "Update existing"}</option>`).join("");
  const statusOpts = ["all", "SUBMITTED", "IN_REVIEW"].map((s) => `<option value="${s}" ${f.status === s ? "selected" : ""}>${s === "all" ? "All statuses" : statusLabel(s)}</option>`).join("");

  const rowsHtml = filtered.length ? filtered.map((r) => `
    <div class="draft-row wf-request-row">
      <span class="type-label">${r.type === "UPDATE_CARD" ? "Update" : "New"}</span>
      <span class="wf-request-main">
        <strong>${escapeHtml(r.id)}${r.type === "UPDATE_CARD" ? ` · ${escapeHtml(r.targetCardRef || "")}` : ""}</strong>
        <small>${escapeHtml(r.type === "UPDATE_CARD" ? ((cards.find((c) => c.ref === r.targetCardRef) || {}).title || r.targetCardRef) : (r.title || ""))}</small>
        <small>${escapeHtml(pendingRequestPath(r) || "No hierarchy path")}</small>
        ${r.sourceTitle ? `<small>Source: ${escapeHtml(r.sourceTitle)}</small>` : ""}
        ${batchSummaryFor(r)}
      </span>
      <span class="wf-request-side">
        <small>Submitted by ${escapeHtml(r.submitter || "")}</small>
        <small>${escapeHtml(wfDisplayTime(r.submittedAt))}</small>
      </span>
      <span class="status ${requestStatusClass(r.status)}">${r.status === "SUBMITTED" ? "Submitted" : "In review"}</span>
      ${isManager ? `<button class="button" type="button" data-wf-pending-open="${escapeHtml(r.id)}">Manage →</button>` : `<button class="button" type="button" data-wf-pending-open="${escapeHtml(r.id)}">View →</button>`}
    </div>`).join("") : `<p class="empty-state">No pending requests match the current filters.</p>`;

  host.innerHTML = `
    <div class="page-heading inline-page-heading">
      <div><span class="eyebrow">${escapeHtml(isManager ? "Manager workspace" : "Agent Page")}</span><h1>Pending Requests</h1><p>Submitted requests waiting for a Manager decision. Every Knowledge Hub user may view this list.</p></div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-pending-back>${escapeHtml(isManager ? "← Back to Manager overview" : "← Back to Knowledge Hub")}</button></div>
    </div>
    <div class="list-toolbar wf-request-toolbar">
      <div class="wf-filter-row">
        <select data-wf-pagent aria-label="Filter by agent">${agentOpts}</select>
        <select data-wf-psector aria-label="Filter by sector">${sectorOpts}</select>
        <select data-wf-pnode aria-label="Filter by subcategory">${nodeOpts}</select>
        <select data-wf-ptype aria-label="Filter by type">${typeOpts}</select>
        <select data-wf-pstatus aria-label="Filter by status">${statusOpts}</select>
      </div>
    </div>
    <div class="surface list-surface">${rowsHtml}</div>`;
  bindPendingList(host, requests, isManager);
}

function hierarchyNodePathLabel(nodeId) {
  const found = findNode(hierarchy, nodeId, []);
  return found ? found.path.filter((n) => n.id !== "root").map((n) => n.name).join(" / ") : "";
}

function subcategoryOptionsHtml(sectorId, selected) {
  if (!sectorId || sectorId === "all") return `<option value="all">All subcategories</option>`;
  const children = getAgentVisibleChildren(sectorId);
  return `<option value="all" ${selected === "all" ? "selected" : ""}>All subcategories</option>${children.map((c) => `<option value="${escapeHtml(c.id)}" ${selected === c.id ? "selected" : ""}>${escapeHtml(c.name)}</option>`).join("")}`;
}

function bindPendingList(host, requests, isManager) {
  $$("[data-wf-pagent]", host).forEach((s) => s.addEventListener("change", () => { pendingState.filter.agent = s.value; renderPendingRequests(); }));
  $$("[data-wf-psector]", host).forEach((s) => s.addEventListener("change", () => { pendingState.filter.sector = s.value; pendingState.filter.node = "all"; renderPendingRequests(); }));
  $$("[data-wf-pnode]", host).forEach((s) => s.addEventListener("change", () => { pendingState.filter.node = s.value; renderPendingRequests(); }));
  $$("[data-wf-ptype]", host).forEach((s) => s.addEventListener("change", () => { pendingState.filter.type = s.value; renderPendingRequests(); }));
  $$("[data-wf-pstatus]", host).forEach((s) => s.addEventListener("change", () => { pendingState.filter.status = s.value; renderPendingRequests(); }));
  $$("[data-wf-pending-back]", host).forEach((b) => b.addEventListener("click", () => activateView(currentWorkspace === "manager" ? "manager" : "home")));
  $$("[data-wf-pending-open]", host).forEach((b) => b.addEventListener("click", () => {
    const id = b.dataset.wfPendingOpen;
    if (isManager) {
      if (currentWorkspace !== "manager") setWorkspace("manager");
      wfManagerState.openRequestId = id;
      activateView("requests");
    } else {
      renderPendingRequestViewer(id, host);
    }
  }));
}

function renderPendingRequestViewer(id, host) {
  const req = RequestRepository.findById(id);
  if (!req) return;
  const target = req.type === "UPDATE_CARD" ? cards.find((c) => c.ref === req.targetCardRef) : null;
  const isManager = currentWorkspace === "manager";
  host.innerHTML = `
    <div class="page-heading inline-page-heading">
      <div><span class="eyebrow">Pending request</span><h1>${escapeHtml(req.id)}</h1><p>Read-only view for Agents. Manager actions stay in Manager Requests.</p></div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-pending-viewer-back>← Back to Pending Requests</button></div>
    </div>
    <div class="form-layout"><div class="surface form-surface">
      <div class="wf-request-meta">
        <span><small>Type</small><strong>${req.type === "UPDATE_CARD" ? "Update existing card" : "New card"}</strong></span>
        <span><small>Submitted by</small><strong>${escapeHtml(req.submitter || "")}</strong></span>
        <span><small>Submitted</small><strong>${escapeHtml(wfDisplayTime(req.submittedAt))}</strong></span>
        <span><small>Sector</small><strong>${escapeHtml(sectorName(wfSectorFromPathLabel(pendingRequestPath(req))))}</strong></span>
      </div>
      ${batchSummaryFor(req) ? `<div class="review-line"><strong>Submission batch</strong><span>${batchSummaryFor(req).replace(/<[^>]+>/g, "")}</span></div>` : ""}
      <div class="review-line"><strong>Hierarchy</strong><span>${escapeHtml(pendingRequestPath(req) || "")}</span></div>
      <div class="review-line"><strong>Title</strong><span>${escapeHtml(req.title || (target ? target.title : ""))}</span></div>
      <div class="review-line"><strong>What is it?</strong><span>${escapeHtml(req.summary || "")}</span></div>
      ${req.keywords && req.keywords.length ? `<div class="review-line"><strong>Keywords</strong><span>${req.keywords.map(escapeHtml).join(", ")}</span></div>` : ""}
      ${req.sourceTitle ? `<div class="review-line"><strong>Source / reference</strong><span>${escapeHtml(req.sourceTitle)}</span></div>` : ""}
      ${req.noteToManager ? `<div class="review-line"><strong>Note to Manager</strong><span>${escapeHtml(req.noteToManager)}</span></div>` : ""}
      ${req.suggestedTopic ? `<div class="wf-match-box"><strong>Suggested new topic: ${escapeHtml(req.suggestedTopic.proposedName)}${req.suggestedTopic.suggestedLevel ? ` <span class="wf-level-chip">${escapeHtml(wfLevelLabel(req.suggestedTopic.suggestedLevel))}</span>` : ""}</strong>${req.suggestedTopic.subTopic ? `<small>+ sub-topic: ${escapeHtml(req.suggestedTopic.subTopic.proposedName)}</small>` : ""}${req.suggestedTopic.duplicateWarning ? `<small class="wf-dup-note">Name already exists at: ${escapeHtml(req.suggestedTopic.duplicateWarning.path)}</small>` : ""}</div>` : ""}
      <p class="wf-hint">${escapeHtml(isManager ? "This is a shared read-only view. Use Manager Requests to act on this request." : "This request is pending a Manager decision. You can track it here until it is resolved.")}</p>
    </div>
    <aside class="surface quiet-aside"><h2>Pending</h2><p>This request is ${req.status === "IN_REVIEW" ? "in review" : "waiting to be opened"}. Nothing has been published.</p></aside></div>`;
  $$("[data-wf-pending-viewer-back]", host).forEach((b) => b.addEventListener("click", () => renderPendingRequests()));
}

// ============================================================================
// WORKFLOW RENDERING
// ============================================================================

function wfCurrentDraft() {
  // Per-card operations use the currently-selected proposed card.
  return wfCurrentCard();
}

function wfHeaderHtml(mode, title, subtitle) {
  const isInitialStep = wfState.step === "setup";
  const backBtn = mode === "agent-index" || isInitialStep ? "" : `<button class="button button-quiet" type="button" data-wf-back>← Back</button>`;
  return `
    <div class="page-heading wf-page-heading">
      <div>
        <span class="eyebrow">${escapeHtml(mode === "manager-requests" ? "Manager workspace" : mode === "manager-editor" ? "Manager workspace" : "Agent Page")}</span>
        <h1>${escapeHtml(title)}</h1>
        ${subtitle ? `<p>${subtitle}</p>` : ""}
      </div>
       <div class="action-row">${backBtn}<button class="icon-button" type="button" data-wf-close aria-label="Close">×</button></div>
    </div>`;
}

// 3-step "how to start / how to finish" stepper shown at the top of the Agent
// workflow. `active` is 1 (setup), 2 (build) or 3 (review/overview).
function wfWorkflowStepperHtml(active) {
  const steps = [
    { n: 1, label: "Set up cards", desc: "Attach evidence, group into cards, choose title & location" },
    { n: 2, label: "Build cards", desc: "Write a proposed card content page" },
    { n: 3, label: "Submit for review", desc: "Review all cards and send to a Manager" },
  ];
  const cell = (s) => {
    const state = s.n < active ? " is-done" : s.n === active ? " is-active" : " is-next";
    return `<div class="wf-step${state}"><div class="wf-step-num">${s.n < active ? "✓" : s.n}</div><div class="wf-step-text"><strong>${escapeHtml(s.label)}</strong><small>${escapeHtml(s.desc)}</small></div></div>`;
  };
  return `<div class="wf-stepper">${steps.map(cell).join("")}</div>`;
}

// Reusable "how to do this section" guide card: what you must do (lead), the
// required bits with live ticks, and the optional bits.
function wfGuideHtml(opts) {
  const req = (opts.required || []).map((r) => `<li class="${r.done ? "is-done" : ""}"><span class="wf-guide-tick">${r.done ? "✓" : "·"}</span><span>${escapeHtml(r.label)}</span></li>`).join("");
  const opt = (opts.optional || []).map((o) => `<li><span class="wf-guide-dot">+</span><span>${escapeHtml(o)}</span></li>`).join("");
  return `
    <div class="wf-guide">
      <button class="wf-guide-toggle" type="button" data-wf-guide-toggle aria-expanded="false" aria-controls="wf-guide-body" title="Show the required steps for this section">
        <span class="wf-guide-info" aria-hidden="true">!</span>
        <span class="wf-guide-title">${escapeHtml(opts.kicker || "HOW TO")}${opts.lead ? ` · ${escapeHtml(opts.lead)}` : ""}</span>
        <span class="wf-guide-chevron" aria-hidden="true">▾</span>
      </button>
      <div class="wf-guide-body" id="wf-guide-body" hidden>
        <div class="wf-guide-head"><span class="eyebrow">${escapeHtml(opts.kicker || "HOW TO")}</span><strong>${escapeHtml(opts.lead)}</strong>${opts.sub ? `<small>${escapeHtml(opts.sub)}</small>` : ""}</div>
        ${req ? `<ul class="wf-guide-req">${req}</ul>` : ""}
        ${opt ? `<ul class="wf-guide-opt">${opt}</ul>` : ""}
      </div>
    </div>`;
}

// Sticky bottom save-status footer. Shows the batch draft reference, saved state,
// and privacy note per requirement 34-35.
function wfSaveStatusFooterHtml(draft, continueLabel) {
  const batch = wfBatch() || draft;
  if (!batch || wfState.step === "overview") return "";
  const saved = batch.saveState === "saved" && batch.savedLabel;
  const body = saved
    ? `<strong>${escapeHtml(batch.id)}</strong><span class="wf-footer-status is-saved">Draft ${escapeHtml(batch.id)} / ${escapeHtml(batch.savedLabel)} / Private until submitted for review</span>`
    : `<strong>${escapeHtml(batch.id)}</strong><span class="wf-footer-status is-unsaved">Draft ${escapeHtml(batch.id)} / Unsaved changes / Private until submitted for review</span>`;
  const label = continueLabel || "Continue →";
  return `
    <div class="wf-save-footer">
      <div class="wf-footer-body"><span class="eyebrow">AUTO-SAVE</span>${body}</div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-footer-save>Save draft</button><button class="button button-primary" type="button" data-wf-footer-continue>${escapeHtml(label)}</button></div>
    </div>`;
}

function bindSaveFooter(host, draft, handleContinue, handleSave) {
  const batch = wfBatch() || draft;
  const saveBtn = host.querySelector("[data-wf-footer-save]");
  if (saveBtn) saveBtn.addEventListener("click", () => {
    if (handleSave) handleSave();
    else { saveAgentDraftRecord(batch); showToast(`Draft ${batch.id} saved`); }
  });
  const contBtn = host.querySelector("[data-wf-footer-continue]");
  if (contBtn) contBtn.addEventListener("click", handleContinue);
  const inlineSave = host.querySelector("[data-wf-save-draft]");
  if (inlineSave && !inlineSave.dataset.wfFooterBound && !saveBtn) {
    inlineSave.addEventListener("click", () => { saveAgentDraftRecord(batch); showToast(`Draft ${batch.id} saved`); });
  }
}

// Reopen an approved card after leaving it (Update composer Back, hash deep-link).
// Shows the card panel and hides the Orbit / results layers around it.
function openOriginCard(originCard, section) {
  activateView("home");
  renderKnowledgeCard(originCard, section || null);
  $("#orbitState").hidden = true;
  $("#resultsState").hidden = true;
  $("#orbitCardList").hidden = true;
  $("#cardState").hidden = false;
  $("#cardState").scrollTop = 0;
  updateCardBackControls();
}

function wfCloseToHome() {
  if (currentWorkspace === "manager") {
    activateView("manager");
  } else {
    const origin = wfState.updateOrigin;
    if (origin && origin.card) {
      openOriginCard(origin.card, origin.section || null);
      return;
    }
    showOrbitState();
    activateView("home");
  }
}

function wfBack() {
  // Update composer: Back returns to the originating card (or home), never to an
  // intermediate step. The draft stays recoverable from Set Up update.
  if (wfState.type === "update" && (wfState.step === "setup" || wfState.step === "search")) {
    if (wfState.step === "setup" && wfState.updateComposing) wfSaveBeforeNavigation();
    wfState.updateComposing = false;
    const origin = wfState.updateOrigin || (typeof wfBatch === "function" ? wfBatch().origin : null) || null;
    const originCard = origin && origin.card;
    if (originCard) {
      try {
        openOriginCard(originCard, origin.section || null);
      } catch (err) {
        wfCloseToHome();
      }
      return;
    }
    wfCloseToHome();
    return;
  }
  const paths = {
    new: { build: "setup", overview: "build" },
    update: { sections: "setup", build: "sections", overview: "build" },
  };
  const previous = paths[wfState.type] && paths[wfState.type][wfState.step];
  if (previous) {
    wfSaveBeforeNavigation();
    wfState.step = previous;
    renderAgentWorkflow();
    return;
  }
  renderAgentWorkflow();
}

function bindWfHeader(host) {
  // Navigation (Back / Close) is delegated once at document level so a render
  // that misses a bind can never leave a button dead. Kept as a hook for clarity.
}

// ============================================================================
// AGENT WORKFLOW
// ============================================================================

function openAgentWorkflow(type, origin) {
  setWorkspaceAgent();
  wfState.type = type;
  wfState.mode = "create";
  wfState.step = "setup";
  wfState.updateOrigin = origin || null;
  const batch = createEmptyAgentDraft(type === "update" ? "UPDATE_CARD" : "NEW_CARD");
  batch.origin = origin || null;
  // A new-card batch holds zero proposed cards until files are uploaded (or the
  // Agent adds a card without source). An update batch targets exactly one card.
  if (type === "update") {
    const pc = createEmptyProposedCard();
    pc.evidenceFileIds = [];
    pc.matchingKeywords = [];
    batch.proposedCards.push(pc);
    const card = origin && origin.ref ? cards.find((c) => c.ref === origin.ref) : null;
    if (card) {
      pc.targetCardRef = card.ref;
      pc.baseVersion = card.version || 1;
      pc.baseHierarchyPath = card.path;
      batch.targetCardRef = card.ref;
      batch.baseVersion = card.version || 1;
      batch.baseHierarchyPath = card.path;
      wfState.targetCard = card;
      // Amendment copy: system copies the approved card EXACTLY into the proposed
      // card; the composer then edits that copy. Nothing publishes until a Manager
      // accepts the proposal.
      cloneCardToProposed(card, pc);
      wfState.updateComposing = true;
      wfState.selectedSections = new Set(); // empty set = whole-card amendment
    }
  }
  wfState.draft = batch;
  wfSelectCardIndex(0);
  activateView("create");
  renderAgentWorkflow();
}

function openResumeDraft(id) {
  const draft = AgentDraftRepository.findById(id);
  if (!draft) return;
  setWorkspaceAgent();
  // Migrate older flat single-card drafts (stored before the batch refactor) into
  // the batch model so previously saved drafts still resume correctly.
  if (!Array.isArray(draft.proposedCards)) {
    const pc = createEmptyProposedCard();
    pc.title = draft.title || "";
    pc.hierarchyPath = (draft.hierarchyPath || []).map((n) => ({ ...n }));
    pc.hierarchyPathLabel = draft.hierarchyPathLabel || "";
    pc.matchingTerms = (draft.matchingTerms || []).slice();
    pc.proposedCardKeywords = (draft.proposedCardKeywords || []).slice();
    pc.suggestedTopic = draft.suggestedTopic ? { ...draft.suggestedTopic } : null;
    pc.textSections = (draft.textSections || []).map((s) => ({ ...s }));
    pc.table = draft.table ? JSON.parse(JSON.stringify(draft.table)) : null;
    pc.flow = draft.flow ? JSON.parse(JSON.stringify(draft.flow)) : null;
    pc.attachments = (draft.attachments || []).map((a) => ({ ...a }));
    pc.relatedCards = (draft.relatedCards || []).map((r) => ({ ...r }));
    pc.noteToManager = draft.noteToManager || "";
    (draft.evidenceFiles || draft.sourceFiles || []).forEach((file) => {
      const id = "f-" + wpNextEid();
      draft.evidenceFiles = draft.evidenceFiles || [];
      draft.evidenceFiles.push({ id, name: file.name || file, size: file.size || 0, extension: (file.extension || ""), sourceTypeApplied: draft.sourceTypeApplied || "" });
      pc.evidenceFileIds.push(id);
      pc.primaryEvidenceFileId = pc.primaryEvidenceFileId || id;
    });
    pc.setupStatus = "ready";
    draft.proposedCards = [pc];
    draft.currentCardIndex = 0;
    if (draft.type === "UPDATE_CARD") {
      draft.targetCardRef = draft.targetCardRef || pc.targetCardRef || "";
      pc.targetCardRef = draft.targetCardRef;
      pc.baseVersion = draft.baseVersion || 0;
      pc.baseHierarchyPath = draft.baseHierarchyPath || "";
    }
  }
  wfState.draft = draft;
  wfSelectCardIndex(draft.currentCardIndex || 0);
  wfState.type = draft.type === "UPDATE_CARD" ? "update" : "new";
  wfState.mode = "resume";
  wfState.targetCard = (draft.targetCardRef || wfCurrentCard().targetCardRef) ? cards.find((c) => c.ref === (draft.targetCardRef || wfCurrentCard().targetCardRef)) || null : null;
  wfState.step = (draft.step && draft.step !== "source" && draft.step !== "matches" && draft.step !== "hierarchy") ? draft.step : "setup";
  if (draft.type === "UPDATE_CARD" && wfState.targetCard) {
    wfState.updateComposing = wfState.step === "setup";
    wfState.selectedSections = new Set(draft.updateSelected || []);
    wfState.updateOrigin = draft.origin && draft.origin.card ? draft.origin : (wfState.updateOrigin || null);
  }
  activateView("create");
  renderAgentWorkflow();
}


// Unique-ish counter for evidence file ids within a batch.
let __wfEid = 0;
function wpNextEid() { __wfEid += 1; return Date.now() + "-" + __wfEid; }

 // removed: no My Drafts / My Submissions page. Pending requests use the shared Pending Requests view.

function renderAgentWorkflow() {
  const host = $("#createState");
  if (!host) return;
  if (wfState.step === "setup") {
    // Update requests run the card-based composer directly on the copied
    // approved card, rendered as one continuous in-place card.
    if (wfState.type === "update" && wfState.updateComposing) { renderUpdateComposerStep(host); return; }
    renderSetupStep(host); return;
  }
  if (wfState.step === "sections") { renderSectionsStep(host); return; }
  if (wfState.step === "build") { renderBuildStep(host); return; }
  if (wfState.step === "overview") { renderOverviewStep(host); return; }
  if (wfState.step === "saved") { return; }
  renderSetupStep(host);
}

// ---- My Drafts page removed. Resume happens inside Set Up New Card. ----

function statusLabel(s) {
  return String(s || "").split("_").map((w) => w[0] + w.slice(1).toLowerCase()).join(" ");
}


// ---- Source/reference first ----

function cleanSourceTitle(filename) {
  return String(filename || "").replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}

const EMAIL_EXTENSIONS = new Set(["eml", "msg"]);
const DOCUMENT_EXTENSIONS = new Set(["pdf", "docx", "xls", "xlsx", "csv", "pptx", "txt", "png", "jpg", "jpeg", "webp"]);

// Automatic source-type classification by extension. Do not guess SOP unless the
// filename itself indicates it. Returns "email", "document", or "other".
function inferSourceType(file) {
  const ext = (file.name.split(".").pop() || "").toLowerCase();
  if (EMAIL_EXTENSIONS.has(ext)) return "email";
  if (DOCUMENT_EXTENSIONS.has(ext)) return "document";
  return "other";
}


function workflowFileMetadata(file) {
  return { name: file.name, size: file.size, extension: file.name.split(".").pop().toLowerCase() };
}

function validWorkflowFile(file) {
  const extension = file.name.split(".").pop().toLowerCase();
  if (!allowedFileExtensions.has(extension)) { showToast(`${file.name}: file type is not allowed`); return false; }
  if (file.size > maxFileSize) { showToast(`${file.name}: exceeds 25 MB`); return false; }
  return true;
}

// Add uploaded evidence files. Each file becomes its OWN proposed card by default
// (req 1): File A -> Proposed Card 1, File B -> Proposed Card 2, etc. Files are
// stored once in a shared evidence pool; each proposed card references file ids.
async function addWorkflowSourceFiles(fileList) {
  const batch = wfBatch();
  if (!batch || wfState.type === "update") return;
  batch.evidenceFiles = batch.evidenceFiles || [];
  const textExt = new Set(["txt","md","csv","json","eml"]);
  for (const file of [...fileList]) {
    if (!validWorkflowFile(file) || batch.evidenceFiles.length >= 10) continue;
    const id = "f-" + wpNextEid();
    const ext = file.name.split(".").pop().toLowerCase();
    const entry = { id, name: file.name, size: file.size, extension: ext, sourceTypeApplied: inferSourceType(file), textContent: "", aiNote: "" };
    if (textExt.has(ext)) {
      try { entry.textContent = await file.text(); } catch(e) { entry.textContent = ""; entry.aiNote = "Could not read file text."; }
    } else if (ext === "pdf") {
      try {
        showToast("Extracting text from PDF: " + file.name + " ...");
        const ab = await file.arrayBuffer();
        const pdfjsLib = await import("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.min.mjs");
        if (pdfjsLib.GlobalWorkerOptions) pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.4.168/pdf.worker.min.mjs";
        const pdf = await pdfjsLib.getDocument({data: ab}).promise;
        let txt = "";
        const maxPages = Math.min(pdf.numPages, 20);
        for (let p=1; p<=maxPages; p++) {
          const page = await pdf.getPage(p);
          const content = await page.getTextContent();
          txt += content.items.map(it=>it.str).join(" ") + "\n";
        }
        entry.textContent = txt.trim().slice(0, 20000);
        if (!entry.textContent) entry.aiNote = "No text could be extracted from this PDF (it may be scanned/images).";
      } catch(e) {
        console.warn("pdf parse failed", e);
        entry.aiNote = "PDF text extraction failed (complex or scanned). Try uploading a text summary.";
      }
    } else if (["doc","docx","xls","xlsx","ppt","pptx"].includes(ext)) {
      entry.aiNote = "Cannot extract text from " + ext.toUpperCase() + " in the browser. Open the file, copy the key content, then paste it in the “Analyze document” box below for AI analysis.";
    } else {
      entry.aiNote = "File type not supported for text extraction. Upload a .txt/.md/.csv or PDF, or paste content in the “Analyze document” box below.";
    }
    batch.evidenceFiles.push(entry);
    const idx = batch.proposedCards.length;
    const pc = createEmptyProposedCard();
    pc.evidenceFileIds.push(id);
    pc.primaryEvidenceFileId = id;
    pc.title = cleanSourceTitle(file.name);
    pc.titleDerivedTerms = deriveTitleTerms(pc.title);
    (pc.titleDerivedTerms).forEach((t) => { if (!pc.keywordProvenance[t]) pc.keywordProvenance[t] = "TITLE_DERIVED"; });
    pc.matchingTerms = pc.titleDerivedTerms.slice();
    pc.setupStatus = pc.title ? "needs-hierarchy" : "needs-title";
    batch.proposedCards.push(pc);
    // Analyze text content and show suggestion
    if (entry.textContent && entry.textContent.trim()) {
      try {
        const analysis = analyzeDocTextForCards(entry.textContent, file.name);
        pc.aiAnalysis = analysis;
        pc.aiNote = "";
        const topSim = analysis.similar && analysis.similar[0];
        let msg = "AI suggestion for " + file.name + ": " + analysis.suggestedFormat + ". ";
        if (topSim) msg += "Similar card: " + (topSim.ref||"") + " (" + (topSim.title||"") + "). ";
        else msg += "No similar card found (new card suggested). ";
        showToast(msg.slice(0, 200));
      } catch(e) { console.warn("analysis failed", e); }
    } else {
      pc.aiAnalysis = null;
      pc.aiNote = entry.aiNote || "No readable text extracted. For best results upload .txt/.md/.csv or a text-based PDF.";
      showToast(file.name + ": " + pc.aiNote.slice(0, 120));
    }
  }
  wfSelectCardIndex(Math.min(wfState.currentCardIndex, Math.max(0, batch.proposedCards.length - 1)));
  batch.setupPhase = "upload";
  wfMarkUnsaved(batch);
  renderSetupStep($("#createState"));
}

function addWorkflowAttachmentFiles(fileList) {
  const pc = wfCurrentCard();
  if (!pc) return;
  for (const file of [...fileList]) {
    if (!validWorkflowFile(file) || pc.attachments.length >= 10) continue;
    pc.attachments.push({ ...workflowFileMetadata(file), label: "Supporting" });
  }
  wfMarkUnsaved();
  renderBuildStep($("#createState"));
}

// ======== Evidence grouping helpers (req 2-4) ========

function wfEvidenceById(id) {
  return (wfEvidenceFiles().find((f) => f.id === id)) || null;
}

function wfCardEvidence(pc) {
  return (pc.evidenceFileIds || []).map(wfEvidenceById).filter(Boolean);
}

function wfPrimaryEvidence(pc) {
  return wfEvidenceById(pc.primaryEvidenceFileId) || wfCardEvidence(pc)[0] || null;
}

// ---- AI document analysis for workflow uploads ----
function analyzeDocTextForCards(text, filename){
  const t = (text || "").trim();
  const lower = t.toLowerCase();
  const lines = t.split(/\n+/).map(l=>l.trim()).filter(Boolean);
  const hasSteps = /\b(step\s*\d|first|then|next|finally|procedure|process flow|how to|instructions?)\b/i.test(lower);
  const hasTableHints = (t.includes("|") && t.split("|").length > 6) || /\b(table|column|row|checklist|list of)\b/i.test(lower) || lines.filter(l=>/^[-*]\d*\.?\s+/.test(l)).length >= 3;
  const suggestedFormat = hasSteps ? "Process Flow (steps/procedure detected)" : (hasTableHints ? "Table / checklist (list-like content detected)" : "Summary + key points");
  let similar = [];
  try {
    if (typeof KnowledgeSearch !== "undefined" && KnowledgeSearch.search) {
      similar = KnowledgeSearch.search({ query: (t.slice(0,1500) || filename || ""), scopeHierarchyNodeId: "root", cards })
        .slice(0,4).map((r) => ({ ref: r.card.ref, title: r.card.title, score: r.score, path: r.card.path || "" }));
    }
  } catch(e) {}
  const top = similar[0];
  // suggest title: first meaningful line or filename
  let suggestedTitle = "";
  for (const ln of lines.slice(0,8)) {
    if (ln.length >= 8 && ln.length <= 120 && !/^https?:/i.test(ln)) { suggestedTitle = ln.replace(/^[#\-*>\d.)\s]+/, "").trim(); break; }
  }
  if (!suggestedTitle && filename) suggestedTitle = filename.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
  // keywords from frequent words
  const stop = new Set(["this","that","with","from","have","will","your","please","the","and","for","are","not","but","was","has","can","all","any","into","over","such","than","them","then","these","those","been","being","have","had","does","did","doing","will","would","could","should","may","might","must","shall"]);
  const words = lower.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w=>w.length>=4 && !stop.has(w));
  const freq = {};
  words.forEach(w=>{ freq[w]=(freq[w]||0)+1; });
  const suggestedKeywords = Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,8).map(x=>x[0]);
  let suggestedPathHint = "";
  if (top && top.path) suggestedPathHint = top.path;
  const plan = [];
  if (top && top.score >= 8) {
    plan.push("Likely UPDATE to existing card: " + (top.ref||"") + " - \"" + (top.title||"") + "\". You may need to MODIFY/REPLACE/ADD a table or steps.");
  } else if (top && top.score >= 4) {
    plan.push("Possibly related: " + (top.ref||"") + " - \"" + (top.title||"") + "\" (score " + top.score + "). Decide: update this card or create a new one.");
  } else {
    plan.push("No strong match found. Looks like a NEW card.");
  }
  plan.push("Recommended format: " + suggestedFormat + ".");
  if (suggestedPathHint) plan.push("Suggested location (from similar card): " + suggestedPathHint + ".");
  if (hasSteps) plan.push("Tip: use a Process Flow with clear steps.");
  if (hasTableHints) plan.push("Tip: use a Table/checklist for structured items.");
  plan.push("Click 'Apply AI suggestions' below to fill title, keywords, and try to set location.");
  return { suggestedFormat, similar: similar.map(s=>({ref:s.ref, title:s.title, score:s.score, path:s.path||""})), plan, hasSteps, hasTableHints, suggestedTitle, suggestedKeywords, suggestedPathHint };
}

// ---- Local browser AI (Transformers.js) ----
let _localAiClassifier = null;
let _localAiLoading = false;
async function ensureLocalAiModel(onProgress){
  if (_localAiClassifier) return _localAiClassifier;
  if (_localAiLoading) throw new Error("Model is already loading. Please wait.");
  _localAiLoading = true;
  try {
    if (onProgress) onProgress("Loading AI library...");
    const mod = await import("https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2");
    const { pipeline, env } = mod;
    env.allowLocalModels = false;
    if (onProgress) onProgress("Downloading small AI model (first time only, may take a minute)...");
    _localAiClassifier = await pipeline("zero-shot-classification", "Xenova/distilbert-base-uncased-mnli");
    if (onProgress) onProgress("AI model ready.");
    return _localAiClassifier;
  } finally {
    _localAiLoading = false;
  }
}

async function analyzeDocTextWithLocalAi(text, filename){
  const base = analyzeDocTextForCards(text, filename); // heuristic + similarity
  try {
    const clf = await ensureLocalAiModel((msg)=>showToast(msg));
    const snippet = (text||"").slice(0, 1500);
    const labels = ["step by step process or procedure", "table, checklist, or structured list", "general policy or summary information"];
    const out = await clf(snippet || filename || "document", labels);
    const topLabel = out && out.labels && out.labels[0] ? out.labels[0] : "";
    let aiSuggest = base.suggestedFormat;
    if (topLabel.includes("process") || topLabel.includes("procedure")) aiSuggest = "Process Flow (AI suggests procedure/steps)";
    else if (topLabel.includes("table") || topLabel.includes("list")) aiSuggest = "Table / checklist (AI suggests structured format)";
    else aiSuggest = "Summary + key points (AI suggests general/info format)";
    base.aiLocal = { topLabel, scores: (out.scores||[]).slice(0,3), suggestion: aiSuggest };
    base.suggestedFormat = aiSuggest + " (confirmed by local AI model)";
    base.plan = ["[Local AI model used] " + aiSuggest].concat(base.plan || []);
  } catch (e) {
    base.aiLocalError = String(e && e.message ? e.message : e);
    base.plan = base.plan || [];
    base.plan.unshift("Local AI model not available: " + base.aiLocalError + ". Using basic analysis.");
  }
  return base;
}

function wfGenerateDraftTableFromText(text){
  const lines = (text||"").split(/\n+/).map(l=>l.trim()).filter(Boolean).slice(0, 30);
  const rows = lines.map((ln, idx)=>{
    // try split by | or tabs or multiple spaces
    let parts = ln.split("|").map(p=>p.trim()).filter(Boolean);
    if (parts.length < 2) parts = ln.split(/\t+/).map(p=>p.trim()).filter(Boolean);
    if (parts.length < 2) parts = [ln];
    return parts;
  });
  const maxCols = Math.max(1, ...rows.map(r=>r.length));
  const header = rows[0] && rows.length > 1 ? rows[0] : ["Item", "Details"];
  const dataRows = rows.length > 1 ? rows.slice(1) : rows;
  const normalized = dataRows.map(r=>{ while(r.length < maxCols) r.push(""); return r.slice(0, maxCols); });
  return { id: workflowUuid(), title: "Draft table (from document)", columns: header.slice(0,maxCols).map((h,i)=>h||("Column "+(i+1))), rows: normalized.slice(0,25) };
}

function wfGenerateDraftFlowFromText(text){
  const lines = (text||"").split(/\n+/).map(l=>l.trim()).filter(Boolean);
  const steps = lines.filter(l=>/^\d+[.)]\s+/.test(l) || /^[-*]\s+/.test(l) || /^(step|first|then|next|finally)\b/i.test(l)).slice(0,12);
  const useSteps = steps.length >= 2 ? steps.map(s=>s.replace(/^[\d.)\-*\s]+/, "").trim()) : lines.slice(0,6).map(s=>s.slice(0,120));
  const nodes = useSteps.map((s,i)=>({ id: "n"+(i+1), type: /\?\s*$/.test(s) ? "decision" : "step", title: s.replace(/\?\s*$/, "").slice(0,80), detail: "" }));
  const edges = [];
  for(let i=0;i<nodes.length-1;i++) edges.push({ id: "e"+(i+1), sourceNodeId: nodes[i].id, targetNodeId: nodes[i+1].id, label: "" });
  return { id: workflowUuid(), title: "Draft flow (from document)", nodes, edges };
}


// Reassign a file to a specific target card id; move to "no card" for grouping into
// a new/free card. Returns the target card the file now belongs to (or null).
function wfMoveEvidenceFile(fileId, targetCardId) {
  const batch = wfBatch();
  if (!batch) return null;
  batch.evidenceFiles = batch.evidenceFiles || [];
  batch.proposedCards = batch.proposedCards || [];
  // Remove the file from every card (it will be re-assigned below).
  batch.proposedCards.forEach((pc) => {
    pc.evidenceFileIds = (pc.evidenceFileIds || []).filter((id) => id !== fileId);
  });
  let target = targetCardId ? batch.proposedCards.find((pc) => pc.localId === targetCardId) : null;
  if (targetCardId && targetCardId === "__new__") {
    target = createEmptyProposedCard();
    target.setupStatus = "needs-title";
    target.suggestedTopic = null;
    batch.proposedCards.push(target);
  }
  if (target) {
    target.evidenceFileIds = target.evidenceFileIds || [];
    if (!target.evidenceFileIds.includes(fileId)) target.evidenceFileIds.push(fileId);
    if (!target.primaryEvidenceFileId) target.primaryEvidenceFileId = fileId;
    if (!target.title) {
      const ef = wfEvidenceById(fileId);
      target.title = ef ? cleanSourceTitle(ef.name) : "";
      target.titleDerivedTerms = deriveTitleTerms(target.title);
      target.matchingTerms = target.titleDerivedTerms.slice();
      (target.titleDerivedTerms).forEach((t) => { if (!target.keywordProvenance[t]) target.keywordProvenance[t] = "TITLE_DERIVED"; });
      target.setupStatus = target.title ? "needs-hierarchy" : "needs-title";
    }
  }
  // Drop only empty, entirely-unconfigured cards that lost their only file to a
  // re-split. This pruning NEVER rewrites stable localIds; remaining cards keep
  // their original ids and only display numbering changes.
  batch.proposedCards = batch.proposedCards
    .filter((pc) => !(pc.evidenceFileIds.length === 0 && !pc.title && !pc.matchingTerms.length && !pc.textSections.some((s) => s.content.trim())));
  if (!batch.proposedCards.length) batch.proposedCards.push(createEmptyProposedCard());
  wfSelectCardIndex(Math.min(wfState.currentCardIndex, Math.max(0, batch.proposedCards.length - 1)));
  wfMarkUnsaved(batch);
  return target;
}

// Remove a proposed Card. Its evidence files are NEVER deleted; they are moved to
// the FIRST REMAINING proposed card. Display numbering is recomputed from array
// position while stable localIds stay unchanged.
function wfRemoveCard(localId) {
  const batch = wfBatch();
  if (!batch) return;
  const cards = batch.proposedCards || [];
  const idx = cards.findIndex((pc) => pc.localId === localId);
  if (idx < 0) return;
  const removed = cards[idx];
  const movedFiles = (removed.evidenceFileIds || []).slice();
  const remaining = cards.filter((pc) => pc.localId !== localId);

  // Last remaining card: never destroy evidence silently. If it still holds
  // evidence (or the workspace is not a per-file grouping), keep a blank
  // "without source" card so nothing is stranded. Otherwise allow a true
  // empty (zero-card) workspace so the Agent is not trapped.
  if (remaining.length === 0) {
    const hasEvidence = wfEvidenceFiles().length > 0;
    if (hasEvidence) {
      const empty = createEmptyProposedCard();
      empty.evidenceFileIds = movedFiles;
      if (movedFiles.length) empty.primaryEvidenceFileId = movedFiles[0];
      empty.setupStatus = "needs-title";
      batch.proposedCards = [empty];
      wfSelectCardIndex(0);
      wfMarkUnsaved(batch);
      showToast("Card " + (idx + 1) + " removed · its " + movedFiles.length + " evidence file" + (movedFiles.length === 1 ? "" : "s") + " moved to a blank card without source.");
      return;
    }
    batch.proposedCards = [];
    wfSelectCardIndex(0);
    wfMarkUnsaved(batch);
    showToast("Card removed · no proposed cards remain.");
    return;
  }

  const first = remaining[0];
  movedFiles.forEach((fid) => {
    first.evidenceFileIds = first.evidenceFileIds || [];
    if (!first.evidenceFileIds.includes(fid)) first.evidenceFileIds.push(fid);
  });
  // Refresh the primary evidence of the destination if it had none.
  if (!first.primaryEvidenceFileId && movedFiles.length) first.primaryEvidenceFileId = movedFiles[0];
  if (!first.title && movedFiles.length) {
    const ef = wfEvidenceById(movedFiles[0]);
    first.title = ef ? cleanSourceTitle(ef.name) : first.title;
    first.setupStatus = first.title ? "needs-hierarchy" : "needs-title";
  }

  batch.proposedCards = remaining;
  wfSelectCardById(first.localId);
  wfMarkUnsaved(batch);
  const destLabel = "Card " + (0 + 1);
  showToast(`Card ${idx + 1} removed. ${movedFiles.length} evidence file${movedFiles.length === 1 ? "" : "s"} moved to ${destLabel}.`);
}

function wfAddCardWithoutSource() {
  const batch = wfBatch();
  if (!batch) return;
  const pc = createEmptyProposedCard();
  pc.setupStatus = "needs-title";
  pc.evidenceFileIds = [];
  batch.proposedCards.push(pc);
  wfSelectCardIndex(batch.proposedCards.length - 1);
  wfMarkUnsaved(batch);
  renderSetupStep($("#createState"));
}

// Stop-words dropped when generating suggested matching terms from the title.
const MATCH_STOP_WORDS = new Set(["a", "an", "the", "and", "or", "of", "for", "to", "in", "on", "at", "with", "by", "from", "this", "that", "is", "are", "be", "new", "update", "information", "info"]);


// Same as above (legacy alias) so other call sites keep working deterministically.

// ---- KEYWORD PROVENANCE (req 10-12, 37) ----
// Each active keyword on a proposed card tracks where it came from:
// TITLE_DERIVED | HIERARCHY_SELECTED | MANUAL | NEW_KEYWORD_PROPOSAL
function deriveTitleTerms(title) {
  return wfTokens(title).filter((t) => !MATCH_STOP_WORDS.has(t));
}

function approvedKeywordSet() {
  const set = new Set();
  cards.forEach((card) => (card.keywords || []).forEach((k) => set.add(wfNormalize(k))));
  getAgentVisibleHierarchy().forEach((s) => {
    const walk2 = (n) => { if (n.id !== "root") set.add(wfNormalize(n.name)); (n.children || []).forEach(walk2); };
    walk2(s);
  });
  return set;
}

// Is a keyword present among approved Knowledge Hub keywords in the relevant tree
// context (req 12)? Used to mark NEW proposed keywords for Manager review.
function isKnownKeyword(term) {
  const tn = wfNormalize(term);
  if (!tn) return true;
  return approvedKeywordSet().has(tn);
}

// Refresh the TITLE_DERIVED candidates and active matching terms to react to the
// CURRENT title (req 9, 37). TITLE_DERIVED terms are removed when they leave the
// title; HIERARCHY_SELECTED / MANUAL / NEW_KEYWORD_PROPOSAL terms are never removed
// automatically. Explicitly-suppressed title terms are not reinserted while the title
// still contains them (req 10).
function syncTitleDerivedTerms(pc) {
  const derived = deriveTitleTerms(pc.title);
  pc.titleDerivedTerms = derived;
  const prev = pc.matchingTerms || [];
  const prov = pc.keywordProvenance || (pc.keywordProvenance = {});
  const suppressed = pc.suppressedTitleTerms || (pc.suppressedTitleTerms = []);
  // 1) Any TITLE_DERIVED term no longer in the title is dropped from active set + provenance.
  prev.slice().forEach((term) => {
    if (prov[term] === "TITLE_DERIVED" && !derived.includes(term)) {
      pc.matchingTerms = pc.matchingTerms.filter((t) => t !== term);
      delete prov[term];
    }
  });
  // 2) Re-add title-derived candidates that are active but missing, unless suppressed.
  derived.forEach((term) => {
    if (!pc.matchingTerms.includes(term)) {
      if (suppressed.includes(term)) return; // Agent explicitly removed it earlier
      if (prov[term] !== "HIERARCHY_SELECTED" && prov[term] !== "MANUAL" && prov[term] !== "NEW_KEYWORD_PROPOSAL") {
        pc.matchingTerms.push(term);
      }
      prov[term] = prov[term] || "TITLE_DERIVED";
    } else if (!prov[term]) {
      prov[term] = "TITLE_DERIVED";
    }
  });
  pc.matchingTerms = [...new Set(pc.matchingTerms)];
  pc.suppressedTitleTerms = suppressed.filter((t) => derived.includes(t)); // keep only still-relevant suppressions
  return pc.matchingTerms;
}

// Carry the Agent's confirmed matching terms into the proposed Card keywords for
// Build, unless explicit proposed card keywords were already set.
function carrySetupToProposal(pc) {
  if (!(pc.matchingTerms && pc.matchingTerms.length)) return;
  if (pc.keywords && pc.keywords.length) return;
  pc.keywords = pc.matchingTerms.slice();
  pc.proposedCardKeywords = pc.matchingTerms.slice();
}

// ---- SET UP NEW CARD (batch: evidence grouping + per-card setup) ----


// Small badge markup for a term: NEW keyword marking (req 11), otherwise provenance hint.
function termBadge(pc, term) {
  const prov = pc.keywordProvenance[term];
  if (prov === "NEW_KEYWORD_PROPOSAL") return `<span class="wf-term-new">NEW</span>`;
  return "";
}

// User-facing setup status (req 8): never expose technical tokens like
// "needs-hierarchy"; show human labels only.
function pcSetupLabel(pc) {
  const hasTitle = !!(pc.title && pc.title.trim());
  const hasPath = !!(pc.hierarchyPath && pc.hierarchyPath.length);
  if (pc.setupStatus === "confirmed") return { icon: "✓", label: "Setup complete", cls: "is-ready" };
  if (pc.setupStatus === "needs-confirmation") return { icon: "•", label: "Needs confirmation", cls: "" };
  if (!hasTitle) return { icon: "•", label: "Needs title", cls: "" };
  if (!hasPath) return { icon: "•", label: "Needs hierarchy", cls: "" };
  return { icon: "•", label: "Needs setup", cls: "" };
}

// User-facing build status (req 23).
function pcBuildLabel(pc) {
  return pc.buildStatus === "built" ? { icon: "✓", label: "Ready for review", cls: "is-ready" } : { icon: "•", label: "Build pending", cls: "" };
}

// One "proposed cards" list row used in the batch setup workspace. The row itself
// selects the card (no separate Configure pseudo-action); a small "Remove card"
// action removes the card and moves its evidence to the first remaining card.
function setupCardRow(pc, idx) {
  const selected = pc.localId === wfState.currentCardId;
  const sel = selected ? " is-sel" : "";
  const setup = pcSetupLabel(pc);
  const build = pcBuildLabel(pc);
  const evidenceCount = (pc.evidenceFileIds || []).length;
  return `
    <div class="setup-card-row${sel}" data-wf-select-card="${escapeHtml(pc.localId)}" role="button" tabindex="0">
      <span class="setup-card-status ${setup.cls}">${selected ? "✓" : setup.icon}</span>
      <span class="setup-card-main">
        <strong>Card ${idx + 1} · ${escapeHtml(pc.title || "Untitled card")}</strong>
        <small>${evidenceCount ? evidenceCount + " evidence file" + (evidenceCount > 1 ? "s" : "") : "No source evidence"} · ${setup.icon} ${setup.label}${pc.buildStatus === "built" ? " · " + build.icon + " " + build.label : ""} · Card ${idx + 1} of ${wfProposedCards().length}</small>
      </span>
      <button class="text-button setup-remove-card" type="button" data-wf-remove-card="${escapeHtml(pc.localId)}" aria-label="Remove Card ${idx + 1}">Remove card</button>
    </div>`;
}

function renderEvidenceGrouping(host, batch) {
  const files = batch.evidenceFiles || [];
  const cardsList = batch.proposedCards || [];
  const fileRow = (file) => {
    const owning = cardsList.findIndex((pc) => (pc.evidenceFileIds || []).includes(file.id));
    const ownerCardId = owning >= 0 ? cardsList[owning].localId : "";
    const options = cardsList.map((pc, i) => `<option value="${escapeHtml(pc.localId)}"${pc.localId === ownerCardId ? " selected" : ""}>Card ${i + 1}${pc.title ? " · " + escapeHtml(pc.title.slice(0, 28)) : ""}</option>`).join("");
    return `
      <div class="file-row wf-source-file" data-wf-file="${escapeHtml(file.id)}">
        <span class="file-icon">${escapeHtml((file.extension || "").toUpperCase())}</span>
        <span class="file-main"><strong>${escapeHtml(file.name)}</strong><small>Request evidence · ${formatFileSize(file.size)}</small></span>
        <label class="wf-assign">Assigned to:
          <select aria-label="Assigned to (${escapeHtml(file.name)})" data-wf-move-file="${escapeHtml(file.id)}">
            ${options}
            <option value="__new__">+ New card</option>
          </select>
        </label>
        <button class="text-button" type="button" data-wf-remove-evidence="${escapeHtml(file.id)}">Remove file</button>
      </div>`;
  };
  return `
    <div class="surface form-surface wf-evidence-panel">
      <div class="wf-section-rule"><span>1</span>Evidence & proposed cards</div>
      ${wfGuideHtml({
        kicker: "STEP 1 · HOW TO START",
        lead: "Attach & group request evidence",
        sub: "Each file becomes its own proposed Card by default. Use the dropdown to group several files into one Card.",
        optional: ["Add another card", "Add a card without source"],
      })}
      <div class="drop-zone small-drop" data-wf-source-drop><span class="drop-symbol">+</span><strong>ATTACH REQUEST EVIDENCE</strong><span>Request evidence · a Manager will review this source. Evidence is never auto-published as a card attachment.</span><button class="button" type="button" data-wf-choose-source>Choose source file(s)</button></div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-add-no-source>+ Add card without source</button></div>
      <div class="file-queue">${files.length ? files.map(fileRow).join("") : `<p class="empty-state">No source attached yet.</p>`}</div>
      <p class="wf-hint">Move a file's dropdown to group it under a different Card, or “+ New card group” to re-split.</p>
    </div>
    <div class="surface form-surface wf-cards-panel">
      <div class="wf-cards-head"><h2 class="wf-setup-h">Proposed cards</h2></div>
      <div class="setup-card-list">${cardsList.length ? cardsList.map((pc, i) => setupCardRow(pc, i)).join("") : `<p class="empty-state">No proposed cards yet · upload evidence or add a card without source.</p>`}</div>
    </div>`;
}

// ---- Auto matching (no explicit Find button) ----
// EXACT and RELATED are recomputed deterministically from the CURRENT active
// keyword set + hierarchy context whenever those inputs change. Small debounce
// (~350ms) for title/keyword typing; hierarchy clicks refresh immediately.
let __matchDebounce = null;
function scheduleAutoMatch(host, pc) {
  if (__matchDebounce) clearTimeout(__matchDebounce);
  __matchDebounce = setTimeout(() => { __matchDebounce = null; if (wfCurrentCard() === pc) renderMatchPanel($("#createState"), pc); }, 180);
}

// Current hierarchy node id for a proposed card (root when none chosen).
function pcNodeId(pc) {
  return pc.hierarchyPath && pc.hierarchyPath.length ? pc.hierarchyPath[pc.hierarchyPath.length - 1].id : "root";
}

// Recompute exact/related + term usage locals synchronously (deterministic, cheap).
function computeMatches(pc) {
  const nodeId = pcNodeId(pc);
  const full = knowledgeContext(pc, nodeId);
  pc.matchCache = full;
  return full;
}

function resultCardHtml(pc, r) {
  const notShared = (r.queryTerms || []).filter((t) => !r.matchedTerms.includes(t));
  return `
      <div class="kc-card ${r.exact ? "is-exact" : "is-related"}">
        <div class="kc-card-head"><button class="result-ref ks-clickable" type="button" data-wf-preview-card="${escapeHtml(r.card.ref)}">${escapeHtml(r.card.ref)}</button><strong>${escapeHtml(r.card.title)}</strong></div>
        <div class="kc-path">${escapeHtml(String(r.card.path).split(" / ").join(" ? "))}</div>
        <div class="kc-ratio">Matched <strong>${r.matchedCount} of ${r.totalActive}</strong> query token${r.totalActive === 1 ? "" : "s"}</div>
        <div class="kc-keyword-compare">
          <div class="kc-compare-title">KEYWORD COMPARISON</div>
          ${r.matchedTerms.length ? `<div class="kc-matched"><span>MATCHED KEYWORDS</span> ${r.matchedTerms.map(escapeHtml).join(" · ")}</div>` : ""}
          ${notShared.length ? `<div class="kc-missed"><span>YOUR KEYWORDS NOT ON THIS CARD</span> ${notShared.map(escapeHtml).join(" · ")}</div>` : ""}
          ${r.otherKeywords.length ? `<div class="kc-other"><span>ADDITIONAL KEYWORDS ON THIS CARD</span> ${r.otherKeywords.map(escapeHtml).join(" · ")}</div>` : ""}
        </div>
        <div class="action-row kc-actions">
          <button class="button" type="button" data-wf-preview-card="${escapeHtml(r.card.ref)}">Preview card</button>
          ${r.exact ? `<button class="text-button" type="button" data-wf-adopt-exact="${escapeHtml(r.card.ref)}">Suggest update</button>` : ""}
        </div>
      </div>`;
}

// Right-hand MATCHES panel: always recomputed from current keywords/hierarchy.
function renderMatchPanel(host, pc) {
  if (!host || !pc) return;
  const aside = host.querySelector("#wfMatchPanelHost");
  if (!aside) return;
  const full = computeMatches(pc);
  const { exact, related } = full;
  const terms = full.terms;
  const counts = full._counts.counts || {};
  const holders = full._counts.holders || {};
  const exactHtml = `<section class="kc-group"><strong class="kc-group-title">EXACT MATCH</strong>${exact.length ? exact.map((r) => resultCardHtml(pc, r)).join("") : `<p class="kc-empty">No exact match found.</p>`}</section>`;
  const relatedHtml = `<section class="kc-group"><strong class="kc-group-title kc-related-title">RELATED KNOWLEDGE</strong>${related.length ? `<div class="kc-related-wrap">${related.map((r) => resultCardHtml(pc, r)).join("")}</div>` : `<p class="kc-empty">No related knowledge found for the active terms.</p>`}</section>`;
  const termFoundRows = terms.map((t) => {
    const n = counts[t] || 0;
    if (n < 2) return "";
    const unique = holders[t].filter((c, i, arr) => arr.findIndex((x) => x.ref === c.ref && String(x.path || "") === String(c.path || "")) === i);
    return `<div class="found-term"><code>${escapeHtml(t)}</code><span>Used in ${unique.length} approved card${unique.length > 1 ? "s" : ""}: ${unique.map((c) => `<button class="text-button ks-clickable" type="button" data-wf-preview-card="${escapeHtml(c.ref)}">${escapeHtml(c.ref)}</button> <span class="found-path">${escapeHtml(String(c.path).split(" / ").join(" ? "))}</span>`).join(", ")}</span></div>`;
  }).filter(Boolean).join("");
  aside.innerHTML = `
        <h2>MATCHES · Card ${wfProposedCards().indexOf(pc) + 1}</h2>
        <p class="matching-scope">Searching in: <strong>${escapeHtml(HierarchyManager.nodes().find((n) => n.id === pcNodeId(pc))?.label || "All Knowledge")}</strong></p>
        ${terms.length ? `${exactHtml}${relatedHtml}${termFoundRows ? `<section class="kc-group"><strong class="kc-group-title">TERM USAGE / FOUND IN CARDS</strong>${termFoundRows}</section>` : ""}` : `<p class="empty-state">Matches update automatically from this Card's keywords and hierarchy.</p>`}`;
  bindMatchPanelActions(aside, pc);
}

// Results action buttons inside the match panel.
function bindMatchPanelActions(host, pc) {
  $$("[data-wf-preview-card]", host).forEach((button) => button.addEventListener("click", () => {
    const card = cards.find((c) => c.ref === button.dataset.wfPreviewCard);
    if (card) openKnowledgePreview(existingCardPreview(card), { eyebrow: "MATCHED KNOWLEDGE CARD", label: card.ref });
  }));
  $$("[data-wf-adopt-exact]", host).forEach((button) => button.addEventListener("click", () => adoptExactMatch(button.dataset.wfAdoptExact)));
}

// ---- Card preview overlay ----
// Opens a NON-NAVIGATING full card preview (existing approved card OR proposed
// card in the real approved-card visual) so Set Up / Build state and scroll are
// untouched. Close/Escape removes the overlay and the workflow stays exactly
// where it was.

function existingCardPreview(card) {
  return {
    ref: card.ref,
    version: card.version || 1,
    path: card.path || "-",
    title: card.title,
    summary: card.summary || "",
    keywords: card.keywords || [],
    sections: card.sections || {},
    updatedLabel: card.updatedLabel,
    approvedBy: card.approvedBy,
  };
}

// Convert the Build editor's DAG model (nodes/edges) into the approved-card
// flow section shape ({path, branches}) for the preview visual.
function flowProposalToCardSection(flow) {
  if (!flow || !Array.isArray(flow.nodes) || !flow.nodes.length) return null;
  const nodes = flow.nodes;
  const edges = flow.edges || [];
  const out = (nid) => edges.filter((e) => e.sourceNodeId === nid);
  let roots = nodes.filter((n) => !edges.some((e) => e.targetNodeId === n.id));
  if (!roots.length) roots = [nodes[0]];
  const path = [];
  const branches = {};
  const seen = new Set();
  const queue = roots.map((n) => n.id);
  while (queue.length) {
    const id = queue.shift();
    const node = nodes.find((x) => x.id === id);
    if (!node || seen.has(id)) continue;
    seen.add(id);
    path.push({ id: node.id, type: node.type || "step", title: node.title || "Step", detail: node.detail || "", decision: node.type === "decision" });
    out(id).forEach((e, i) => {
      const t = nodes.find((x) => x.id === e.targetNodeId);
      if (!t) return;
      if (i === 0 && !seen.has(t.id)) queue.push(t.id);
      else if (!(branches[id] || []).some((b) => b.id === t.id)) {
        (branches[id] = branches[id] || []).push({ id: t.id, label: e.label || (i === 0 ? "" : "Branch"), title: t.title || "Step", decision: t.type === "decision" });
      }
    });
  }
  return { title: flow.title || "Proposed process flow", path, branches };
}

function proposedCardPreview(pc) {
  const kw = pc.proposedCardKeywords && pc.proposedCardKeywords.length ? pc.proposedCardKeywords : (pc.keywords || []);
  const tables = wfDraftTables(pc).map((table) => JSON.parse(JSON.stringify(table)));
  const flows = wfDraftFlows(pc).map(flowProposalToCardSection).filter(Boolean);
  const attachments = (pc.attachments || []).map((a) => ({
    type: (a.extension || "FILE").toUpperCase(),
    name: a.name,
    role: a.label || "Supporting",
    size: formatFileSize(a.size),
    uploader: "Agent (proposed)",
    date: "·",
    action: "Preview",
  }));
  const related = (pc.relatedCards || []).map((r) => ({ ref: r.ref, title: r.title, reason: r.reason || "" }));
  return {
    ref: null,
    version: null,
    path: pc.hierarchyPathLabel || "-",
    title: pc.title || "Untitled proposed card",
    summary: wfPrimaryContent(pc) || "",
    keywords: kw,
    extraTexts: (pc.textSections || []).filter((s) => !s.primary && (s.content || "").trim()).map((s) => ({ heading: s.heading, content: s.content })),
    sections: { table: tables[0] || null, tables, flow: flows[0] || null, flows, attachments, related, atAGlance: null },
    note: pc.type === "UPDATE_CARD" ? "Proposed update · pre-publish preview. Not yet part of the approved Knowledge Hub." : "Pre-publish preview of this proposed card.",
  };
}

// Render a submitted Manager request as the real full-card visual (same shape the
// approved/preview card renderer uses), so the Manager sees the card exactly as
// it will be presented after approval.
function requestCardPreviewShape(req) {
  const sc = req.sectionChanges || {};
  const tables = (req.tables || (sc.table && sc.table.proposed) || (req.table ? [req.table] : [])).map((table) => JSON.parse(JSON.stringify(table)));
  const flows = (req.flows || (sc.flow && sc.flow.proposed) || (req.flow ? [req.flow] : [])).map(flowProposalToCardSection).filter(Boolean);
  const attachments = (req.attachments || []).map((a) => ({
    type: (a.extension || "FILE").toUpperCase(),
    name: a.name,
    role: a.label || "Supporting",
    size: formatFileSize(a.size),
    uploader: "Agent (submitted)",
    date: "",
    action: "Preview",
  }));
  const related = (req.relatedCards || []).map((r) => ({ ref: r.ref, title: r.title, reason: r.reason || "" }));
  return {
    ref: null,
    version: null,
    path: req.hierarchyPathLabel || req.baseHierarchyPath || "-",
    title: req.title || "Untitled proposed card",
    summary: req.summary || (sc.summary && sc.summary.proposed) || "",
    keywords: (req.keywords || []).slice(),
    extraTexts: (req.textSections || []).filter((s) => !s.primary && (s.content || "").trim()).map((s) => ({ heading: s.heading, content: s.content })),
    sections: { table: tables[0] || null, tables, flow: flows[0] || null, flows, attachments, related, atAGlance: null },
    note: req.type === "UPDATE_CARD"
      ? `Proposed update of ${req.targetCardRef || "existing card"} · pre-publish preview. Not yet part of the approved Knowledge Hub.`
      : "Submitted proposed card · pre-publish preview. Not yet part of the approved Knowledge Hub.",
  };
}

function openKnowledgePreview(card, opts = {}) {
  closeKnowledgePreview();
  const sections = card.sections || {};
  const controls = [
    sections.table ? ["table", "Table"] : null,
    sections.flow ? ["flow", "Process Flow"] : null,
    sections.attachments && sections.attachments.length ? ["attachments", `Attachments (${sections.attachments.length})`] : null,
    sections.related && sections.related.length ? ["related", `Related Cards (${sections.related.length})`] : null,
    sections.atAGlance ? ["glance", "At a glance"] : null,
  ].filter(Boolean);
  const controlsHtml = controls.length
    ? `<div class="card-section-controls" role="group" aria-label="Knowledge card sections">${controls.map(([key, label]) => `<button class="card-section-control" type="button" data-card-section="${key}">${label}</button>`).join("")}</div>`
    : "";
  const textHtml = (card.extraTexts && card.extraTexts.length)
    ? `<div class="preview-text-sections">${card.extraTexts.map((s) => `<div class="preview-text-section"><h4>${escapeHtml(s.heading || "")}</h4>${s.content ? `<p>${escapeHtml(s.content)}</p>` : ""}</div>`).join("")}</div>`
    : "";
  const overlay = document.createElement("div");
  overlay.className = "wf-preview-overlay";
  overlay.innerHTML = `
    <div class="wf-preview-backdrop" data-wf-preview-close></div>
    <div class="wf-preview-dialog" role="dialog" aria-modal="true" aria-label="${escapeHtml(opts.label || card.title || "Card preview")}">
      <div class="wf-preview-head">
        <div class="wf-preview-heading">
          <span class="eyebrow">${escapeHtml(opts.eyebrow || (card.version ? "KNOWLEDGE CARD" : "PROPOSED CARD"))}</span>
          <strong>${escapeHtml(opts.label || (card.version ? card.ref : "Card preview"))}</strong>
        </div>
        <button class="text-button" type="button" data-wf-preview-close>Close preview</button>
      </div>
      <div class="wf-preview-body">
        <article class="knowledge-card">
          <header class="card-header">
            <div class="card-header-top">
              <div class="card-header-main">
                <div class="card-identity">${card.ref ? `<span>${escapeHtml(card.ref)}</span>` : ""}${card.version ? `<span>Version ${card.version}</span>` : `<span>Pre-publish preview</span>`}</div>
                <p class="card-path">${escapeHtml(card.path || "-")}</p>
                <div class="keywords" aria-label="Keywords">${(card.keywords || []).map((k) => `<span>${escapeHtml(k)}</span>`).join("")}</div>
              </div>
            </div>
            <h3>${escapeHtml(card.title || "Untitled card")}</h3>
            <p class="card-summary">${escapeHtml(card.summary || "")}</p>
            ${card.note ? `<p class="wf-hint">${escapeHtml(card.note)}</p>` : ""}
          </header>
          <div class="card-sections">
            ${textHtml}
            ${controlsHtml}
            <div class="card-section-panel" id="wfPreviewPanel" aria-live="polite"></div>
          </div>
          ${card.updatedLabel || card.approvedBy ? `<footer class="card-meta">${card.updatedLabel ? `<span>${escapeHtml(card.updatedLabel)}</span>` : ""}${card.approvedBy ? ` <span>Approved by ${escapeHtml(card.approvedBy)}</span>` : ""}</footer>` : ""}
        </article>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  bindKnowledgePreview(overlay, card);
  return overlay;
}

function bindKnowledgePreview(overlay, card) {
  overlay.querySelectorAll("[data-wf-preview-close]").forEach((b) => b.addEventListener("click", closeKnowledgePreview));
  const keyHandler = (e) => { if (e.key === "Escape") closeKnowledgePreview(); };
  overlay._previewKeyHandler = keyHandler;
  document.addEventListener("keydown", keyHandler);
  bindPreviewPanel(overlay, card);
  overlay.querySelectorAll("[data-card-section]").forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.cardSection;
    overlay.querySelectorAll("[data-card-section]").forEach((x) => x.classList.toggle("is-active", x === b));
    const panel = overlay.querySelector("#wfPreviewPanel");
    if (panel) panel.innerHTML = cardSectionBody(card, key);
    bindPreviewPanel(overlay, card);
  }));
}

function bindPreviewPanel(overlay, card) {
  if (card.sections && card.sections.flow) {
    const model = { path: card.sections.flow.path || [], branches: card.sections.flow.branches || {} };
    overlay.querySelectorAll("[data-flow-node]").forEach((b) => b.addEventListener("click", () => {
      const id = b.dataset.flowNode;
      const found = model.path.find((n) => n.id === id) || [].concat(...Object.values(model.branches)).find((n) => n.id === id);
      const detail = overlay.querySelector("#flowNodeDetail");
      if (detail && found) detail.innerHTML = `<strong>${escapeHtml(found.title)}</strong><span>${escapeHtml(found.detail || "")}</span>`;
    }));
  }
  overlay.querySelectorAll("[data-toast]").forEach((b) => b.addEventListener("click", () => showToast(`${b.dataset.toast} · proposed file, available after approval`)));
  overlay.querySelectorAll("[data-open-card]").forEach((b) => b.addEventListener("click", () => {
    const c = cards.find((x) => x.ref === b.dataset.openCard);
    if (c) { closeKnowledgePreview(); openKnowledgePreview(existingCardPreview(c), { eyebrow: "MATCHED KNOWLEDGE CARD", label: c.ref }); }
  }));
  const ts = overlay.querySelector("#tableSearchInput");
  if (ts) ts.addEventListener("input", (e) => filterTableRows(e.target.value));
}

function closeKnowledgePreview() {
  const overlay = document.querySelector(".wf-preview-overlay");
  if (overlay) {
    if (overlay._previewKeyHandler) document.removeEventListener("keydown", overlay._previewKeyHandler);
    overlay.remove();
  }
}

// Localized keyword term block: chips + add button + inline input + NEW note.
// Re-rendered on localized changes WITHOUT touching the title input, so the caret
// and scroll position are preserved while typing.
function renderTermBlock(host, pc) {
  const block = host.querySelector("#wfKeywordBlock");
  if (!block) return;
  syncTitleDerivedTerms(pc);
  const terms = pc.matchingTerms || [];
  const termChips = terms.length ? terms.map((t) => `
    <span class="kw-chip is-on setup-term">${escapeHtml(t)}${termBadge(pc, t)}<button class="setup-term-x" type="button" data-wf-remove-term="${escapeHtml(t)}" aria-label="Remove ${escapeHtml(t)}">×</button></span>`).join("") : `<span class="wf-hint">No keywords yet. Edit the Card title or add a keyword.</span>`;
  const hasNew = terms.some((t) => pc.keywordProvenance[t] === "NEW_KEYWORD_PROPOSAL");
  block.innerHTML = `
        <div class="kw-chips setup-terms" id="wfSetupTerms">${termChips}</div>
        ${hasNew ? `<p class="wf-hint wf-new-note"><span class="wf-term-new">NEW</span> keyword · Manager review required.</p>` : ""}
        <div class="action-row" id="wfKeywordActions">
          <button class="button button-quiet" type="button" data-wf-add-term>+ Add keyword</button>
        </div>
        <div id="wfAddTermInline"></div>`;
  bindKeywordBlock(host, pc);
}

// Bind the "+ Add keyword" button to open the inline mini-form (no prompt()).
function bindKeywordBlock(host, pc) {
  const addBtn = host.querySelector("#wfKeywordActions [data-wf-add-term]");
  $$("[data-wf-add-term]", host).forEach((b) => b.addEventListener("click", () => openAddKeywordInline(host, pc)));
  if (addBtn) {
    $$("[data-wf-remove-term]", host).forEach((button) => button.addEventListener("click", () => {
      const term = button.dataset.wfRemoveTerm;
      pc.matchingTerms = (pc.matchingTerms || []).filter((t) => t !== term);
      if (pc.keywordProvenance[term] === "TITLE_DERIVED") (pc.suppressedTitleTerms = pc.suppressedTitleTerms || []).push(term);
      delete pc.keywordProvenance[term];
      pc.proposedCardKeywords = (pc.proposedCardKeywords || []).filter((k) => k !== term);
      pc.matchingKeywords = (pc.matchingKeywords || []).filter((k) => k !== term);
      wfMarkUnsaved();
      renderTermBlock(host, pc);
      scheduleAutoMatch(host, pc);
    }));
  }
}

// Inline "Add keyword" mini-form built into the page.
function openAddKeywordInline(host, pc) {
  const holder = host.querySelector("#wfAddTermInline");
  if (!holder) return;
  holder.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "wf-inline-add";
  wrap.innerHTML = `
    <label>New keyword<input id="wfNewKeywordInput" placeholder="Type a keyword·" aria-label="Type a keyword"></label>
    <button class="button" type="button" data-wf-add-term-done>Add</button>
    <button class="text-button" type="button" data-wf-add-term-cancel>Cancel</button>`;
  holder.appendChild(wrap);
  const input = wrap.querySelector("#wfNewKeywordInput");
  if (input) input.focus();
  const done = () => {
    const v = (input && input.value || "").trim();
    if (!v) { showToast("Enter a keyword first"); if (input) input.focus(); return; }
    addKeywordToCard(host, pc, v);
    holder.innerHTML = "";
    const addBtn = host.querySelector("#wfKeywordActions [data-wf-add-term]");
    if (addBtn) addBtn.focus();
  };
  wrap.querySelector("[data-wf-add-term-done]").addEventListener("click", done);
  if (input) input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); done(); } });
  wrap.querySelector("[data-wf-add-term-cancel]").addEventListener("click", () => { holder.innerHTML = ""; const addBtn = host.querySelector("#wfKeywordActions [data-wf-add-term]"); if (addBtn) addBtn.focus(); });
}

// Add a keyword to the proposed card with correct provenance (NEW vs existing).
function addKeywordToCard(host, pc, t) {
  if (!(pc.matchingTerms || []).includes(t)) pc.matchingTerms.push(t);
  if (!isKnownKeyword(t)) {
    pc.keywordProvenance[t] = "NEW_KEYWORD_PROPOSAL";
    pc.suggestedNewKeywords = pc.suggestedNewKeywords || [];
    if (!pc.suggestedNewKeywords.some((s) => s.term === t)) pc.suggestedNewKeywords.push({ term: t, status: "pending" });
  } else {
    pc.keywordProvenance[t] = "MANUAL";
  }
  pc.suppressedTitleTerms = (pc.suppressedTitleTerms || []).filter((x) => x !== t);
  wfMarkUnsaved();
  renderTermBlock(host, pc);
  scheduleAutoMatch(host, pc);
}

function computeSetupFooterLabel(pc, isUpdate) {
  const title = pc.title && pc.title.trim();
  const hasPath = !!(pc.hierarchyPath && pc.hierarchyPath.length);
  if (!title || !hasPath) return "Complete setup →";
  if (pc.setupStatus === "confirmed") {
    const allConfirmed = wfProposedCards().every((c) => c.setupStatus === "confirmed");
    return allConfirmed ? (isUpdate ? "Continue to sections →" : "Build cards →") : "Confirm & next card →";
  }
  return "Confirm & next card →";
}

function renderSetupStep(host) {
  const batch = wfBatch();
  if (!batch) return;
  const isUpdate = wfState.type === "update";
  const pc = wfCurrentCard();
  if (!pc) { renderSetupStepEmpty(host, batch, isUpdate); return; }
  const target = wfState.targetCard;
  const selectedId = pc.hierarchyPath && pc.hierarchyPath.length ? pc.hierarchyPath[pc.hierarchyPath.length - 1].id : "root";
  const path = LocationSelector.path(selectedId);
  const totalCards = batch.proposedCards.length;
  const cardNo = wfProposedCards().indexOf(pc) + 1;

  const selectedNode = selectedId === "root" ? null : ((findNode(hierarchy, selectedId, []) || {}).node || null);
  const existingCards = directCardsForNode(selectedId);
  const selectedLevel = selectedNode ? wfLevelLabel(selectedNode.level) : "";
  const batchHere = batch.proposedCards.filter((c) =>
    c !== pc && c.hierarchyPath && c.hierarchyPath.length &&
    pc.hierarchyPath && pc.hierarchyPath.length === c.hierarchyPath.length &&
    c.hierarchyPath.every((n, i) => pc.hierarchyPath[i] && pc.hierarchyPath[i].id === n.id)
  ).length;
  const addsHere = batchHere + 1;
  const cardsAfter = existingCards.length + addsHere;

  const existingCardsHtml = path.length && existingCards.length ? `
    <div class="wf-existing-cards">
      <span class="eyebrow">Existing cards at this location · ${existingCards.length} card${existingCards.length === 1 ? "" : "s"}</span>
      ${existingCards.map((c) => `
        <div class="kc-loc-row"><span class="result-ref">${escapeHtml(c.ref)}</span><span>${escapeHtml(c.title)}</span><small>Version ${c.version || 1} · ${escapeHtml(c.path)}</small></div>`).join("")}
    </div>` : "";

  const selectedImpactHtml = path.length ? `
    <div class="wf-impact-preview">
      <strong>Impact preview</strong>
      <div class="wf-impact-row"><span>Selected: <code>${escapeHtml(pathLabel(path))}</code></span><span class="wf-term-new">${escapeHtml(selectedLevel)}</span></div>
      <div class="wf-impact-row"><span>Cards at this location after adding</span><span>${existingCards.length} ? ${cardsAfter}</span></div>
      <div class="wf-impact-row wf-impact-sub"><span>Already there ${existingCards.length} · this batch adds +${addsHere} card${addsHere === 1 ? "" : "s"}</span></div>
    </div>` : "";

  const suggestLabel = (() => {
    const parent = selectedNode;
    if (!parent) return "+ Suggest new topic";
    return parent.level === "Sector" ? "+ Suggest new subtopic under " + parent.name : "+ Suggest new topic under " + parent.name;
  })();

  const hierarchyHtml = `
    <div class="setup-hierarchy">
      <div class="wf-section-rule"><span>3</span>Where does this knowledge belong?</div>
      ${LocationSelector.render(pc.hierarchyPath)}
      ${existingCardsHtml}
      ${selectedImpactHtml}
      <span class="eyebrow">Relevant keywords here</span>
      <p class="wf-hint">Click any keyword that also applies to this card.</p>
      ${renderLevelKeywords(pc, selectedId)}
      <div class="action-row">
        <button class="text-button" type="button" data-wf-suggest-topic>${suggestLabel}</button>
      </div>
      <div id="wfSuggestTopicHost"></div>
    </div>`;

  const primaryEvidence = wfPrimaryEvidence(pc);
  const hasTitle = !!(pc.title && pc.title.trim());
  const hasPath = !!(pc.hierarchyPath && pc.hierarchyPath.length);
  const configGuide = wfGuideHtml({
    kicker: "STEP 2 · HOW TO FINISH SETUP",
    lead: "Configure this Card, then use the button at the bottom",
    sub: "The footer ticks this Card off and moves you to the next incomplete Card. When every Card is configured it becomes “Build cards →”.",
    required: [
      { label: "Give the Card a title", done: hasTitle },
      { label: "Choose where it belongs (hierarchy)", done: hasPath },
    ],
    optional: ["Add/remove keywords", "Suggest a new topic", "Group files via the dropdown above"],
  });

  host.innerHTML = `
    ${wfHeaderHtml("agent", isUpdate ? "Set up update for " + (target ? target.ref : "") : "Set up new card(s)", isUpdate ? "" : "Add a new Card to the Knowledge Hub in three steps.")}
    ${wfWorkflowStepperHtml(isUpdate ? 1 : 1)}
    <div class="form-layout setup-layout">
      <div class="wf-setup-left">
        ${isUpdate ? `<div class="surface form-surface">
          <h2 class="wf-setup-h">${target ? "Updating " + target.ref : "Update existing card"}</h2>
          ${target ? `<div class="wf-current-card"><span class="result-ref">${escapeHtml(target.ref)}</span><strong>${escapeHtml(target.title)}</strong><small>Current approved title. Edit below only if you wish to propose a title change.</small></div>` : ""}
        </div>` : renderEvidenceGrouping(host, batch)}
        <div class="surface form-surface wf-card-config">
          ${configGuide}
          <div class="wf-section-rule"><span>2</span>Card title & keywords</div>
          <h2 class="wf-setup-h">Card ${cardNo} of ${totalCards}${isUpdate ? " (update)" : ""}</h2>
          <div class="wf-primary-file">${primaryEvidence ? `<span class="file-icon">${escapeHtml(primaryEvidence.extension.toUpperCase())}</span><span>Primary evidence (seeds title): <strong>${escapeHtml(primaryEvidence.name)}</strong></span>` : `<span class="wf-hint">No source evidence attached</span>`}</div>
          ${pc.aiAnalysis ? `<div class="wf-match-box" style="margin:10px 0;border-left:4px solid #2f7d57"><strong>AI analysis (from uploaded text)</strong><small><strong>Suggested format:</strong> ${escapeHtml(pc.aiAnalysis.suggestedFormat||"")}</small>${pc.aiAnalysis.suggestedTitle ? `<small><strong>Suggested title:</strong> ${escapeHtml(pc.aiAnalysis.suggestedTitle)}</small>` : ""}${(pc.aiAnalysis.suggestedKeywords||[]).length ? `<small><strong>Suggested keywords:</strong> ${escapeHtml((pc.aiAnalysis.suggestedKeywords||[]).join(", "))}</small>` : ""}${pc.aiAnalysis.suggestedPathHint ? `<small><strong>Suggested location:</strong> ${escapeHtml(pc.aiAnalysis.suggestedPathHint)}</small>` : ""}${(pc.aiAnalysis.similar||[]).slice(0,2).map(s=>`<small>Similar: ${escapeHtml(s.ref||"")} — ${escapeHtml(s.title||"")}</small>`).join("")}${(pc.aiAnalysis.plan||[]).map(p=>`<small>• ${escapeHtml(p)}</small>`).join("")}<div class="action-row" style="margin-top:8px;flex-wrap:wrap"><button class="button button-primary" type="button" id="wfApplyAiSuggestionsBtn">Apply AI suggestions (title + keywords)</button>${(pc.aiAnalysis.hasTableHints||String(pc.aiAnalysis.suggestedFormat||"").includes("Table"))?'<button class="button" type="button" id="wfGenTableBtn">Create draft table from text</button>':""}${(pc.aiAnalysis.hasSteps||String(pc.aiAnalysis.suggestedFormat||"").includes("Flow"))?'<button class="button" type="button" id="wfGenFlowBtn">Create draft steps from text</button>':""}</div></div>` : `<div class="wf-hint" style="margin:8px 0">${escapeHtml(pc.aiNote || "Tip: upload .txt/.md/.csv or text-based PDF for AI analysis. For Word/Excel/PowerPoint, upload a text summary for now.")}</div>`}
          <div class="action-row" style="margin:6px 0;flex-wrap:wrap"><button class="button" type="button" id="wfRunLocalAiBtn" title="Download small AI model in browser (once)">Run deeper AI analysis (browser)</button></div>

          <h2 class="wf-setup-h">Card title</h2>
          <label>Card title<input id="wfSetupTitle" value="${escapeHtml(pc.title || (target ? target.title : ""))}" placeholder="e.g. Cigna pre-authorization requirements" autocomplete="off"></label>
          <p class="wf-hint">Review or amend this title · it will become the proposed Knowledge Card title.</p>

          <h2 class="wf-setup-h">Keywords for this card</h2>
          <p class="wf-hint">Title-derived keywords update live as you type; · removes one. A term not in approved knowledge is marked <span class="wf-term-new">NEW</span> for Manager review.</p>
          <div id="wfKeywordBlock"></div>

          <hr>
          ${hierarchyHtml}
        </div>
      </div>
      <aside class="surface quiet-aside wf-match-panel" id="wfMatchPanelHost"></aside>
    </div>
    ${wfSaveStatusFooterHtml(batch, computeSetupFooterLabel(pc, isUpdate))}`;
  bindWfHeader(host);
  if (!isUpdate) bindEvidenceGrouping(host, batch);
  bindSetupStep(host, pc, isUpdate);
  renderTermBlock(host, pc);
  renderMatchPanel(host, pc);
}

function renderSetupStepEmpty(host, batch, isUpdate) {
  host.innerHTML = `
    ${wfHeaderHtml("agent", isUpdate ? "Set up update" : "Set up new card(s)", isUpdate ? "" : "Attach evidence to create proposed Cards, or add a Card without source.")}
    <div class="setup-layout">
      ${isUpdate ? `<div class="surface form-surface"><h2 class="wf-setup-h">Update existing card</h2><p class="empty-state">Missing proposed card configuration.</p></div>` : renderEvidenceGrouping(host, batch)}
    </div>
    ${wfSaveStatusFooterHtml(batch)}`;
  bindWfHeader(host);
  if (!isUpdate) bindEvidenceGrouping(host, batch);
}

// Evidence grouping: upload, remove, move-file-between-cards, add-without-source.
function bindEvidenceGrouping(host, batch) {
  host.querySelector("[data-wf-choose-source]")?.addEventListener("click", () => { selectedFileKind = "wf-source"; $("#filePicker").click(); });
  const zone = host.querySelector("[data-wf-source-drop]");
  if (zone) {
    zone.addEventListener("dragover", (event) => { event.preventDefault(); zone.classList.add("is-dragging"); });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
    zone.addEventListener("drop", (event) => { event.preventDefault(); zone.classList.remove("is-dragging"); void addWorkflowSourceFiles(event.dataTransfer.files); });
  }
  $$("[data-wf-move-file]", host).forEach((select) => select.addEventListener("change", () => {
    const target = select.value;
    wfMoveEvidenceFile(select.dataset.wfMoveFile, target);
    renderSetupStep(host);
  }));
  $$("[data-wf-remove-evidence]", host).forEach((b) => b.addEventListener("click", () => {
    const fileId = b.dataset.wfRemoveEvidence;
    const removed = wfEvidenceFiles().find((f) => f.id === fileId);
    batch.evidenceFiles = batch.evidenceFiles.filter((f) => f.id !== fileId);
    (batch.proposedCards || []).forEach((pc) => {
      pc.evidenceFileIds = (pc.evidenceFileIds || []).filter((id) => id !== fileId);
      if (pc.primaryEvidenceFileId === fileId) pc.primaryEvidenceFileId = pc.evidenceFileIds[0] || "";
    });
    // Drop only empty, entirely-unconfigured cards; stable localIds are never rewritten.
    batch.proposedCards = batch.proposedCards
      .filter((pc) => !(pc.evidenceFileIds.length === 0 && !pc.title && !pc.matchingTerms.length && !pc.hierarchyPath.length && !wfPrimaryContent(pc).trim()));
    if (!batch.proposedCards.length && wfEvidenceFiles().length) {
      batch.proposedCards.push(createEmptyProposedCard());
    }
    wfSelectCardIndex(Math.min(Math.max(0, batch.proposedCards.length - 1), batch.proposedCards.length - 1));
    wfMarkUnsaved(batch);
    renderSetupStep(host);
  }));
  $$("[data-wf-select-card]", host).forEach((b) => b.addEventListener("click", () => {
    wfSelectCardById(b.dataset.wfSelectCard);
    renderSetupStep(host);
  }));
  $$("[data-wf-remove-card]", host).forEach((b) => b.addEventListener("click", () => {
    wfRemoveCard(b.dataset.wfRemoveCard);
    renderSetupStep(host);
  }));
  host.querySelector("[data-wf-add-no-source]")?.addEventListener("click", () => wfAddCardWithoutSource());
}


function pathLabel(path) {
  return (path || []).map((n) => n.name).join(" / ");
}

// Approved keywords relevant to the CURRENT selected node/branch: the deeper the
// path the more specific and generally shorter the returned set becomes.
function renderLevelKeywords(pc, selectedId) {
  const inBranch = (card) => cardIsInBranch(card, selectedId);
  const branchCards = cards.filter(inBranch);
  const pool = branchCards.length ? branchCards : cards;
  const kwSet = new Set();
  pool.forEach((card) => (card.keywords || []).forEach((k) => kwSet.add(k)));
  const max = branchCards.length ? 6 : 10;
  const list = [...kwSet].slice(0, max);
  if (!list.length) return `<p class="wf-hint">No approved keywords yet at this level · add it below with “+ Add keyword” if none of these apply.</p>`;
  return `
    <div class="kw-chips level-kws">${list.map((k) => `<button class="kw-chip${(pc.matchingTerms || []).includes(k) ? " is-on" : ""}" type="button" data-wf-level-kw="${escapeHtml(k)}">${escapeHtml(k)}</button>`).join("")}</div>
    <p class="wf-hint">Click any keyword that also applies to this card to add it as a HIERARCHY_SELECTED term. It is not added automatically.</p>`;
}

// Clicking a level keyword adds it to matchingTerms as HIERARCHY_SELECTED.
function toggleLevelKeyword(pc, kw, host) {
  const idx = pc.matchingTerms.indexOf(kw);
  if (idx >= 0) { pc.matchingTerms.splice(idx, 1); }
  else {
    pc.matchingTerms.push(kw);
    pc.keywordProvenance[kw] = "HIERARCHY_SELECTED";
    pc.suppressedTitleTerms = (pc.suppressedTitleTerms || []).filter((t) => t !== kw);
  }
  wfMarkUnsaved();
  renderSetupStep(host);
}

// Capture and restore the page scroll position around a full-step re-render so
// discrete actions (card select, hierarchy pick, confirm, add/remove) do not jump.
function captureScroll() {
  return window.scrollY || (document.documentElement && document.documentElement.scrollTop) || (document.body && document.body.scrollTop) || 0;
}
function restoreScroll(y) {
  try { window.scrollTo(0, y || 0); } catch {}
}

function bindSetupStep(host, pc, isUpdate) {
  // Card title: live regeneration of title-derived keywords WITHOUT re-rendering
  // the whole step, preserving the caret and scroll (req 10, 11).
  const titleInput = host.querySelector("#wfSetupTitle");
  if (titleInput) titleInput.addEventListener("input", (event) => {
    pc.title = event.target.value;
    if (pc.setupStatus === "confirmed" || pc.setupStatus === "needs-confirmation") pc.setupStatus = "needs-confirmation";
    else pc.setupStatus = pc.title && pc.title.trim() ? (pc.setupStatus === "needs-title" ? "needs-hierarchy" : pc.setupStatus) : "needs-title";
    wfMarkUnsaved();
    renderTermBlock(host, pc);
    scheduleAutoMatch(host, pc);
  });

  // Add keyword (inline form) + removing terms are wired in renderTermBlock; the
  // title-input path above stays focused. Term removal is also bound here for the
  // level-keyword chips which live outside the term block.

  // Hierarchy level keywords toggle (localized; updates the term block + matches).
  $$("[data-wf-level-kw]", host).forEach((button) => button.addEventListener("click", () => toggleLevelKeyword(pc, button.dataset.wfLevelKw, host)));

  // Draft-local selection never changes the Orbit navigation path.
  LocationSelector.bind(host, (path) => {
    const y = captureScroll();
    pc.hierarchyPath = path;
    pc.hierarchyPathLabel = hierarchyPathFromDraft(pc);
    if (pc.setupStatus === "confirmed") pc.setupStatus = "needs-confirmation";
    else pc.setupStatus = !(pc.title && pc.title.trim()) ? "needs-title" : path.length ? "ready" : "needs-hierarchy";
    wfMarkUnsaved();
    renderSetupStep(host);
    restoreScroll(y);
  });

  // Suggest topic inline panel.
  const suggestHost = host.querySelector("#wfSuggestTopicHost");
  host.querySelector("[data-wf-suggest-topic]")?.addEventListener("click", () => {
    renderSuggestTopic(suggestHost, pc);
  });
  // If a suggested topic already exists, show it inline.
  if (pc.suggestedTopic && suggestHost) {
    const sub = pc.suggestedTopic.subTopic ? ` <span class="wf-hint">+ sub-topic <strong>${escapeHtml(pc.suggestedTopic.subTopic.proposedName)}</strong></span>` : "";
    suggestHost.innerHTML = `<div class="wf-suggest-topic-panel"><p class="wf-hint">Proposed: <strong>${escapeHtml(pc.suggestedTopic.proposedName)}</strong>${sub} <span class="wf-term-new">NEW</span> · Manager review</p><button class="text-button" type="button" data-wf-dismiss-suggest>Remove</button></div>`;
    suggestHost.querySelector("[data-wf-dismiss-suggest]")?.addEventListener("click", () => { pc.suggestedTopic = null; suggestHost.innerHTML = ""; });
  }

  // Setup progression is handled entirely by the bottom footer.
  const wfApplyBtn = host.querySelector("#wfApplyAiSuggestionsBtn");
  if (wfApplyBtn) wfApplyBtn.addEventListener("click", () => {
    const an = pc.aiAnalysis;
    if (!an) { showToast("No AI suggestions to apply."); return; }
    if (an.suggestedTitle && (!pc.title || !pc.title.trim())) {
      pc.title = an.suggestedTitle;
      const ti = host.querySelector("#wfSetupTitle"); if (ti) ti.value = an.suggestedTitle;
    }
    if (Array.isArray(an.suggestedKeywords)) {
      pc.matchingTerms = pc.matchingTerms || [];
      an.suggestedKeywords.forEach(k => { if (k && !pc.matchingTerms.includes(k)) pc.matchingTerms.push(k); });
    }
    pc.setupStatus = (pc.title && pc.title.trim()) ? (pc.hierarchyPath && pc.hierarchyPath.length ? "ready" : "needs-hierarchy") : "needs-title";
    wfMarkUnsaved();
    renderTermBlock(host, pc);
    showToast("Applied AI suggestions (title + keywords). Set location in the hierarchy if needed.");
    renderSetupStep(host);
  });

  const wfGenTableBtn = host.querySelector("#wfGenTableBtn");
  if (wfGenTableBtn) wfGenTableBtn.addEventListener("click", () => {
    const batch = wfBatch(); const evIds = pc.evidenceFileIds || [];
    let text = "";
    for (const fid of evIds) { const ef = (batch && batch.evidenceFiles||[]).find(f=>f.id===fid); if (ef && ef.textContent) { text = ef.textContent; break; } }
    if (!text.trim()) { showToast("No extracted text available to build a table."); return; }
    pc.table = wfGenerateDraftTableFromText(text);
    wfMarkUnsaved();
    showToast("Draft table created. Continue to Build step to refine it.");
    wfState.step = "build";
    renderAgentWorkflow();
  });
  const wfGenFlowBtn = host.querySelector("#wfGenFlowBtn");
  if (wfGenFlowBtn) wfGenFlowBtn.addEventListener("click", () => {
    const batch = wfBatch(); const evIds = pc.evidenceFileIds || [];
    let text = "";
    for (const fid of evIds) { const ef = (batch && batch.evidenceFiles||[]).find(f=>f.id===fid); if (ef && ef.textContent) { text = ef.textContent; break; } }
    if (!text.trim()) { showToast("No extracted text available to build steps."); return; }
    pc.flow = wfGenerateDraftFlowFromText(text);
    wfMarkUnsaved();
    showToast("Draft flow/steps created. Continue to Build step to refine it.");
    wfState.step = "build";
    renderAgentWorkflow();
  });

    // Local AI deep analysis in Agent setup
  const wfAiBtn = host.querySelector("#wfRunLocalAiBtn");
  if (wfAiBtn) wfAiBtn.addEventListener("click", async () => {
    try {
      wfAiBtn.disabled = true; wfAiBtn.textContent = "Loading AI model...";
      const batch = wfBatch();
      if (!batch) { showToast("No draft."); wfAiBtn.disabled=false; wfAiBtn.textContent="Run deeper AI analysis (browser)"; return; }
      const evIds = pc.evidenceFileIds || [];
      let done = false;
      for (const fid of evIds) {
        const ef = (batch.evidenceFiles||[]).find(f=>f.id===fid);
        if (ef && ef.textContent && ef.textContent.trim()) {
          const analysis = await analyzeDocTextWithLocalAi(ef.textContent, ef.name);
          pc.aiAnalysis = analysis;
          done = true;
          break;
        }
      }
      if (!done) showToast("No readable text found in uploaded files. Use .txt/.md/.csv for AI analysis.");
      else showToast("AI analysis updated.");
      renderSetupStep(host);
    } catch(e) {
      console.error(e);
      showToast("AI failed: " + (e && e.message ? e.message : e));
      wfAiBtn.disabled = false; wfAiBtn.textContent = "Run deeper AI analysis (browser)";
    }
  });

    bindSaveFooter(host, pc, () => {
    const title = pc.title && pc.title.trim();
    const hasPath = !!(pc.hierarchyPath && pc.hierarchyPath.length);
    if (!title) { showToast("A card title is required"); return; }
    if (!hasPath) { showToast("Select where this knowledge belongs before continuing"); return; }
    const y = captureScroll();
    pc.setupStatus = "confirmed";
    carrySetupToProposal(pc);
    wfMarkUnsaved();
    wfSaveBeforeNavigation();
    const next = wfProposedCards().findIndex((c) => c.setupStatus !== "confirmed");
    if (next >= 0) {
      wfSelectCardIndex(next);
      wfSaveBeforeNavigation();
      renderSetupStep(host);
      restoreScroll(y);
      showToast(`Setup complete · Card ${next + 1} still needs setup.`);
      return;
    }
    // All cards confirmed ? go to Build.
    wfSaveBeforeNavigation();
    if (isUpdate) { wfState.step = "sections"; }
    else { wfState.step = "build"; wfSelectCardIndex(0); }
    renderAgentWorkflow();
  });
}

function adoptExactMatch(ref) {
  const card = cards.find((c) => c.ref === ref);
  if (!card) return;
  setWorkspaceAgent();
  const batch = wfBatch();
  const pc = wfCurrentCard();
  if (batch) batch.type = "UPDATE_CARD";
  if (pc) pc.type = "UPDATE_CARD";
  wfState.type = "update";
  selectWorkflowTarget(ref);
}

// On-demand "+ Suggest new topic": show nearby similar topics to avoid duplicates,
// and let the Agent optionally propose a sub-topic beneath the new topic too.
function wfLevelLabel(level) {
  return {
    Sector: "Sector",
    Category: "Related topic",
    Topic: "Sub-topic",
    Subtopic: "2nd sub-topic",
    "Extra Keyword": "Extra keyword",
  }[level] || level || "Topic";
}

function wfChildLevel(parentId) {
  if (!parentId || parentId === "root") return "Sector";
  const found = findNode(hierarchy, parentId, []);
  if (!found) return "Topic";
  const map = { Sector: "Category", Category: "Topic", Topic: "Subtopic", Subtopic: "Extra Keyword", "Extra Keyword": "Extra Keyword" };
  return map[found.node.level] || "Topic";
}

function wfHubLevelTotals() {
  const totals = { Sector: 0, Category: 0, Topic: 0, Subtopic: 0, "Extra Keyword": 0 };
  const walk = (node) => {
    if (node.id !== "root" && totals[node.level] != null) totals[node.level]++;
    (node.children || []).forEach(walk);
  };
  walk(hierarchy);
  return totals;
}

function wfSiblingCountFor(parentId) {
  const children = !parentId || parentId === "root" ? hierarchy.children : ((findNode(hierarchy, parentId, []) || {}).node || {}).children || [];
  return children.length;
}

// Children topics directly under a parent node (used by the manager reviewer's
// "Current children under selected parent" hint).
function wfTopicChildren(parentId) {
  if (!parentId || parentId === "root") {
    return (hierarchy.children || []).map((c) => ({ id: c.id, name: c.name, level: c.level || "Sector" }));
  }
  const found = findNode(hierarchy, parentId, []);
  if (!found) return [];
  return (found.node.children || []).map((c) => ({ id: c.id, name: c.name, level: c.level || wfChildLevel(parentId) }));
}

// Exact duplicate scan runs over the FULL tree (not just card-visible nodes) so a
// proposed name that already exists anywhere is flagged with its first sector path.
function wfExactDuplicateTopic(proposedName) {
  const q = wfNormalize(proposedName);
  if (!q) return null;
  let dup = null;
  const walk = (node, path) => {
    if (dup) return;
    if (node.id !== "root" && wfNormalize(node.name) === q) { dup = { node, path: [...path, node.name] }; return; }
    (node.children || []).forEach((c) => walk(c, [...path, node.name]));
  };
  walk(hierarchy, []);
  return dup;
}

// Similarity search grouped letter-by-letter by level; each match shows its card count.
function similarTopicMatchesGrouped(proposedName) {
  const nameTokens = wfTokens(proposedName);
  const byLevel = {};
  if (!nameTokens.length) return byLevel;
  const walk = (node, path) => {
    const nodeTokens = wfTokens(node.name);
    const shared = [...new Set(nameTokens.filter((t) => nodeTokens.includes(t)))];
    if (node.id !== "root" && shared.length) {
      const cardsHere = cardsForNode(node.id).length;
      const entry = { level: node.level, name: node.name, path: [...path, node.name].join(" / "), shared, cardsHere };
      (byLevel[node.level] = byLevel[node.level] || []).push(entry);
    }
    (node.children || []).forEach((c) => walk(c, [...path, node.name]));
  };
  walk(hierarchy, []);
  return byLevel;
}

function renderSuggestTopic(host, draft) {
  if (!host) return;
  const parentPath = draft.hierarchyPath.length ? draft.hierarchyPath.map((n) => n.name).join(" > ") : "Root";
  const parentId = draft.hierarchyPath.length ? draft.hierarchyPath[draft.hierarchyPath.length - 1].id : "root";
  const childLevel = wfChildLevel(parentId);
  const childLevelLabel = wfLevelLabel(childLevel);
  const siblingCount = wfSiblingCountFor(parentId);
  host.innerHTML = `
    <div class="wf-suggest-topic-panel">
      <strong>Propose a new <span class="wf-level-chip">${escapeHtml(childLevelLabel)}</span></strong>
      <p class="wf-hint">Parent: <code>${escapeHtml(parentPath)}</code></p>
      <label>Name<input id="wfSuggestedSetupName" placeholder="e.g. Pre-authorization" autocomplete="off"></label>
      <div id="wfHierarchyCheck" class="wf-hierarchy-check"></div>
      <div class="wf-subtopic-question" id="wfSubtopicQuestion" hidden>
        <p class="wf-hint">Should there also be a sub-topic under this new topic?</p>
        <div class="action-row">
          <button class="button button-quiet" type="button" data-wf-subtop-yes>Yes, add a sub-topic</button>
          <button class="button button-quiet" type="button" data-wf-subtop-no>No topic only</button>
        </div>
        <label id="wfSubtopLabel" hidden>Sub-topic name<input id="wfSuggestedSubName" placeholder="e.g. Prior approval"></label>
      </div>
      <div id="wfImpactPreview" class="wf-impact-preview" hidden></div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-submit-topic>Suggest</button><button class="text-button" type="button" data-wf-dismiss-suggest>Cancel</button></div>
    </div>`;
  const nameInput = host.querySelector("#wfSuggestedSetupName");
  const checkHost = host.querySelector("#wfHierarchyCheck");
  const impactHost = host.querySelector("#wfImpactPreview");
  let duplicateAcked = false;

  const updateChecks = () => {
    const v = nameInput.value.trim();
    const childLevelHere = wfChildLevel(parentId);
    const totals = wfHubLevelTotals();
    // Impact preview (5C)
    if (v) {
      const parentName = draft.hierarchyPath.length ? draft.hierarchyPath[draft.hierarchyPath.length - 1].name : "the Hub";
      const totalKey = childLevelHere === "Category" ? "Sector" : childLevelHere;
      const hubTotal = totals[childLevelHere] || 0;
      impactHost.hidden = false;
      impactHost.innerHTML = `<strong>Impact preview</strong>
        <div class="wf-impact-row"><span>New ${escapeHtml(wfLevelLabel(childLevelHere))} under <code>${escapeHtml(parentName)}</code></span><span class="wf-term-new">+1</span></div>
        <div class="wf-impact-row"><span>Siblings at this level: ${siblingCount} parent child${siblingCount === 1 ? "" : "ren"}</span><span>${siblingCount} ? ${siblingCount + 1}</span></div>
        ${totalKey === childLevelHere ? `<div class="wf-impact-row"><span>Hub-wide ${escapeHtml(wfLevelLabel(childLevelHere).toLowerCase())}s</span><span>${hubTotal} ? ${hubTotal + 1}</span></div>` : ""}
        <div class="wf-impact-row"><span>Cards this adds</span><span>+1 (this card)</span></div>`;
    } else {
      impactHost.hidden = true;
      impactHost.innerHTML = "";
    }
    // Duplicate + similarity (5A / 5B)
    const dup = wfExactDuplicateTopic(v);
    const grouped = similarTopicMatchesGrouped(v);
    duplicateAcked = false;
    const levelOrder = ["Sector", "Category", "Topic", "Subtopic", "Extra Keyword"];
    const groupHtml = levelOrder
      .filter((lvl) => grouped[lvl] && grouped[lvl].length)
      .map((lvl) => {
        const items = grouped[lvl].slice(0, 6);
        const more = grouped[lvl].length - items.length;
        return `<div class="wf-sim-level"><span class="wf-sim-level-head">${escapeHtml(wfLevelLabel(lvl))}${lvl === "Sector" ? "s" : "s"} · ${grouped[lvl].length} match${grouped[lvl].length === 1 ? "" : "es"}</span>
          ${items.map((m) => `<div class="kc-loc-row">${m.cardsHere > 0 ? `<span class="wf-sim-cards">${m.cardsHere} card${m.cardsHere === 1 ? "" : "s"}</span>` : ""}<code>${escapeHtml(m.path)}</code></div>`).join("")}
          ${more ? `<span class="wf-hint">+ ${more} more</span>` : ""}</div>`;
      }).join("");
    const similarHtml = Object.keys(grouped).length
      ? `<div class="wf-sim-block"><span class="wf-hint">Similar in the tree (updates letter-by-letter):</span>${groupHtml}</div>`
      : (v ? `<span class="wf-hint">No similar topics anywhere in the tree.</span>` : "");
    if (dup) {
      const sector = dup.path[0] || "";
      checkHost.innerHTML = `<div class="wf-dup-warning"><strong>A “${escapeHtml(dup.node.name)}” already exists</strong>
        <div>Full path: <code>${escapeHtml(dup.path.join(" / "))}</code></div>
        <div>First appears in sector <strong>${escapeHtml(sector)}</strong> · ${escapeHtml(wfCardCountText(dup.node.id))}</div>
        <div class="wf-hint">Add the card under the existing topic instead, or clarify the name to avoid a duplicate.</div>
        ${similarHtml}</div>`;
    } else {
      checkHost.innerHTML = similarHtml;
    }
  };
  nameInput.addEventListener("input", updateChecks);
  host.querySelector("[data-wf-subtop-yes]").addEventListener("click", () => {
    host.querySelector("#wfSubtopLabel").hidden = false;
    host.querySelector("[data-wf-subtop-no]").textContent = "No sub-topic";
  });
  host.querySelector("[data-wf-subtop-no]").addEventListener("click", () => {
    host.querySelector("#wfSubtopLabel").hidden = true;
    host.querySelector("#wfSuggestedSubName").value = "";
    host.querySelector("[data-wf-subtop-yes]").textContent = "Yes, add a sub-topic";
  });
  updateChecks();
  host.querySelector("[data-wf-submit-topic]").addEventListener("click", () => {
    const v = nameInput.value.trim();
    if (!v) { showToast("Enter a topic name"); return; }
    const dup = wfExactDuplicateTopic(v);
    const btn = host.querySelector("[data-wf-submit-topic]");
    if (dup && !duplicateAcked) {
      duplicateAcked = true;
      btn.textContent = "Name exists · suggest anyway?";
      showToast("A topic with this exact name already exists");
      return;
    }
    const subV = host.querySelector("#wfSuggestedSubName") ? host.querySelector("#wfSuggestedSubName").value.trim() : "";
    draft.suggestedTopic = {
      parentNodeId: parentId,
      proposedName: v,
      orbitLabel: v,
      suggestedLevel: childLevel,
      subTopic: subV ? { parentProposedName: v, proposedName: subV, orbitLabel: subV } : null,
      duplicateWarning: dup ? { path: dup.path.join(" / "), sector: dup.path[0] || "" } : null,
    };
    wfMarkUnsaved(draft);
    const subBadge = subV ? ` <span class="wf-hint">+ sub-topic <strong>${escapeHtml(subV)}</strong></span>` : "";
    host.innerHTML = `<div class="wf-suggest-topic-panel"><p class="wf-hint">Proposed: <strong>${escapeHtml(v)}</strong>${subBadge} <span class="wf-term-new">NEW</span> · ${escapeHtml(wfLevelLabel(childLevel))} · Manager review</p><button class="text-button" type="button" data-wf-dismiss-suggest>Remove</button></div>`;
    host.querySelector("[data-wf-dismiss-suggest]")?.addEventListener("click", () => { draft.suggestedTopic = null; host.innerHTML = ""; });
  });
  host.querySelector("[data-wf-dismiss-suggest]")?.addEventListener("click", () => { host.innerHTML = ""; });
}

function wfCardCountText(nodeId) {
  const n = cardsForNode(nodeId).length;
  return `${n} card${n === 1 ? "" : "s"}`;
}

function selectWorkflowTarget(ref) {
  const card = cards.find((item) => item.ref === ref);
  if (!card) return;
  const draft = wfCurrentDraft();
  draft.targetCardRef = card.ref;
  draft.baseVersion = card.version || 1;
  draft.baseHierarchyPath = card.path;
  const batch = wfBatch();
  if (batch) {
    batch.targetCardRef = card.ref;
    batch.baseVersion = card.version || 1;
    batch.baseHierarchyPath = card.path;
  }
  wfState.targetCard = card;
  wfState.selectedSections = new Set(); // empty set = whole-card amendment
  wfState.updateComposing = true;
  const pc = wfCurrentCard();
  if (pc) cloneCardToProposed(card, pc);
  wfMarkUnsaved();
  wfSaveBeforeNavigation();
  wfState.step = "setup";
  renderAgentWorkflow();
}

// ---- Hierarchy selection for Add New ----

function hierarchyPickPath(nodeId) {
  const found = findNode(hierarchy, nodeId, []);
  if (!found) return [];
  return found.path.filter((n) => n.id !== "root").map((n) => ({ id: n.id, name: n.name }));
}

function saveAgentDraftRecord(draft) {
  const batch = wfBatch() || draft;
  batch.saveState = "saving";
  batch.updatedAt = wfNow();
  batch.step = wfState.step || "setup";
  if (typeof wfState.currentCardIndex === "number") batch.currentCardIndex = wfState.currentCardIndex;
  // Refresh hierarchy labels on every proposed card + the batch. The batch is the
  // workspace container (not a card); its label derives from the first card so the
  // stored record reads consistently and no longer trips on a missing hierarchyPath.
  (batch.proposedCards || []).forEach((pc) => {
    pc.hierarchyPathLabel = hierarchyPathFromDraft(pc);
  });
  batch.hierarchyPathLabel = (batch.proposedCards && batch.proposedCards[0]) ? hierarchyPathFromDraft(batch.proposedCards[0]) : (batch.baseHierarchyPath || "");
  const existing = AgentDraftRepository.findById(batch.id);
  if (existing) AgentDraftRepository.update(batch);
  else AgentDraftRepository.insert(batch);
  batch.saveState = "saved";
  batch.savedAt = wfNow();
  batch.updatedAt = batch.savedAt;
  batch.savedLabel = `Saved ${wfDisplayTime(batch.savedAt)}`;
  AgentDraftRepository.update(batch);
  const sectorLabel = (batch.proposedCards && batch.proposedCards[0]) ? (batch.proposedCards[0].hierarchyPathLabel || "") : "";
  wfAudit(existing ? "AGENT_DRAFT_SAVED" : "AGENT_DRAFT_CREATED", { draftId: batch.id, sector: wfSectorFromPathLabel(sectorLabel), hierarchyPath: sectorLabel, cardCount: (batch.proposedCards || []).length });
  const footerStatus = $("#createState .wf-footer-status");
  if (footerStatus) footerStatus.innerHTML = `Draft ${escapeHtml(batch.id)} / ${escapeHtml(batch.savedLabel || "Saved")} / Private until submitted for review`;
  updatePendingHeader();
}

// ---- Update Existing: deterministic search ----

function renderUpdateSearchStep(host) {
  const draft = wfCurrentDraft();
  let results = [];
  let exact = [];
  let related = [];
  const query = (wfState.searchQuery || draft.sourceTitle || "").trim();
  if (query) {
    const ranked = KnowledgeSearch.search({ query, cards })
      .filter((item) => item.score > 0)
      .sort((a, b) => (a.match.type === b.match.type ? b.score - a.score : a.match.type === "direct" ? -1 : 1));
    exact = ranked.filter((item) => item.match.type === "direct");
    related = ranked.filter((item) => item.match.type === "related");
    results = ranked;
  }
  const resultHtml = (item) => `
    <article class="result-item ${item.match.type === "direct" ? "exact" : ""}">
      <span class="result-ref">${escapeHtml(item.card.ref)}</span>
      <div class="result-body">
        <div class="result-title-row"><strong>${escapeHtml(item.card.title)}</strong><span class="result-version">Version ${item.card.version || 1}</span></div>
        <p class="result-path">${escapeHtml(item.card.path)}</p>
        <p class="result-summary">${escapeHtml(item.card.summary)}</p>
      </div>
      <button class="button result-open" type="button" data-wf-pick-card="${escapeHtml(item.card.ref)}">Use this card</button>
    </article>`;

  host.innerHTML = `
    ${wfHeaderHtml("agent", "Update existing card", "Search approved cards deterministically, then select the correct card to update. You can change multiple sections in one request.")}
    <div class="form-layout">
      <div class="surface form-surface">
        <label>Search the Knowledge Hub<input id="wfUpdateSearch" value="${escapeHtml(query)}" placeholder="Reference, title, path or keyword (e.g. Cigna, KH-0184)"></label>
        <button class="button button-primary" type="button" data-wf-run-update-search>Search</button>
        ${query ? `
          ${exact.length ? `<section class="results-group"><h3 class="results-head">EXACT MATCHES <small>· ${exact.length}</small></h3>${exact.map(resultHtml).join("")}</section>` : ""}
          ${related.length ? `<section class="results-group"><h3 class="results-head">RELATED RESULTS <small>· ${related.length}</small></h3>${related.map(resultHtml).join("")}</section>` : ""}
          ${!results.length ? `<p class="empty-state">No approved results for “${escapeHtml(query)}”.</p>` : ""}` : `<p class="empty-state">Enter a search above to find the card to update.</p>`}
        <div class="action-row"><button class="button" type="button" data-wf-save-draft>Save draft</button></div>
      </div>
      <aside class="surface quiet-aside"><h2>Tip</h2><p>You can also start from an open card using its “Suggest update” action; it pre-fills the card and section for you.</p></aside>
    </div>`;
  bindWfHeader(host);
  $$("[data-wf-run-update-search]", host).forEach((b) => b.addEventListener("click", () => {
    const input = host.querySelector("#wfUpdateSearch");
    if (input) { wfState.searchQuery = input.value.trim(); renderUpdateSearchStep(host); }
  }));
  $$("[data-wf-pick-card]", host).forEach((b) => b.addEventListener("click", () => {
    selectWorkflowTarget(b.dataset.wfPickCard);
  }));
  $$("[data-wf-save-draft]", host).forEach((b) => b.addEventListener("click", () => saveAgentDraftRecord(draft) && showToast(`Draft ${draft.id} saved`)));
}

// ---- Primary and additional text content ----

const WF_SECTION_KEYS = ["summary", "text", "table", "flow", "attachments", "related", "hierarchy", "keywords"];

function wfRevertBuildStatus(draft) {
  if (draft.buildStatus === "built") draft.buildStatus = null;
}

// A proposed-card section (attachments / related cards) is only shown once the
// Agent explicitly adds it; empty defaults stay hidden until activated.
function wfActivateSection(draft, key) {
  if (!draft.activeSections) draft.activeSections = [];
  if (!draft.activeSections.includes(key)) draft.activeSections.push(key);
}
function wfDeactivateSection(draft, key) {
  if (draft.activeSections) draft.activeSections = draft.activeSections.filter((k) => k !== key);
}
function wfSectionActive(draft, key) {
  if (draft.activeSections && draft.activeSections.includes(key)) return true;
  if (key === "attachments") return !!(draft.attachments && draft.attachments.length);
  if (key === "related") return !!(draft.relatedCards && draft.relatedCards.length);
  return false;
}

// Refresh the dynamic footer continue label after a build edit without a full render.
function refreshBuildFooter(host, draft) {
  const btn = host.querySelector("[data-wf-footer-continue]");
  if (!btn) return;
  const isUpdate = wfState.type === "update";
  btn.textContent = computeBuildFooterLabel(draft, isUpdate);
}

// Which added optional Build sections are still incomplete (must be filled, or
// the section removed, before the card can be marked ready).
function wfIncompleteBuildSections(draft) {
  const missing = [];
  const primary = wfPrimarySection(draft);
  const extras = (draft.textSections || []).filter((s) => s.id !== primary.id);
  if (extras.some((s) => !(s.heading || "").trim() || !(s.content || "").trim())) missing.push("Text sections");
  if (wfDraftTables(draft).some((table) => !(table.title || "").trim() || !(table.rows || []).some((r) => (r || []).some((c) => String(c || "").trim())))) missing.push("Table");
  if (wfDraftFlows(draft).some((flow) => !(flow.title || "").trim() || !(((flow.nodes || []).length > 1) || ((flow.edges || []).length > 0)))) missing.push("Process Flow");
  if (wfSectionActive(draft, "attachments") && !(draft.attachments || []).length) missing.push("Attachments");
  if (wfSectionActive(draft, "related") && !(draft.relatedCards || []).length) missing.push("Related Cards");
  return missing;
}

function computeBuildFooterLabel(draft, isUpdate) {
  const hasTitle = !!(draft.title && draft.title.trim());
  const hasContent = !!wfPrimaryContent(draft).trim();
  if (!hasTitle || !hasContent) return "Build this card";
  if (wfIncompleteBuildSections(draft).length) return "Complete added sections →";
  const allBuilt = wfProposedCards().every((c) => c.buildStatus === "built");
  return allBuilt ? "Review all cards →" : "Mark ready & next card →";
}

function renderBuildStep(host) {
  const batch = wfBatch();
  const draft = wfCurrentCard();
  const isUpdate = wfState.type === "update";
  const target = wfState.targetCard;
  if (isUpdate && !target) { renderUpdateSearchStep(host); return; }
  if (!draft) { renderSetupStep(host); return; }
  const total = wfProposedCards().length;
  const idx = wfState.currentCardIndex;
  const pathLabel = isUpdate ? (draft.baseHierarchyPath || (target && target.path)) : draft.hierarchyPathLabel;
  const shownTitle = isUpdate ? (draft.title && draft.title !== (target && target.title) ? draft.title : (target && target.title) || "") : (draft.title || "");

  const primary = wfPrimarySection(draft);

  const currentKeywords = draft.proposedCardKeywords && draft.proposedCardKeywords.length ? draft.proposedCardKeywords : (draft.keywords || []);
  const keywordHtml = `
    <div class="wf-build-keywords">
      <label>Proposed card keywords <span class="wf-hint">confirmed in Set Up · click a chip to remove it, or add a new one below</span></label>
      <div class="kw-chips">${currentKeywords.length ? currentKeywords.map((k) => `<button class="kw-chip is-on" type="button" data-wf-kw-toggle="${escapeHtml(k)}" title="Click to remove ${escapeHtml(k)}">${escapeHtml(k)} ·</button>`).join("") : `<span class="wf-hint">No proposed card keywords yet · add them in Set Up or with the button below.</span>`}</div>
      <div class="action-row">
        <button class="button button-quiet" type="button" data-wf-add-build-kw>+ Add keyword</button>
      </div>
      <div id="wfAddBuildKwInline"></div>
    </div>`;

  const addSectionBar = `
    <div class="wf-add-section-bar"><span>+ Add section</span>
      <button class="button button-quiet" type="button" data-wf-add-section="text">Text</button>
      <button class="button button-quiet" type="button" data-wf-add-section="table">Table</button>
      <button class="button button-quiet" type="button" data-wf-add-section="flow">Process Flow</button>
      ${wfSectionActive(draft, "attachments") ? "" : `<button class="button button-quiet" type="button" data-wf-add-section="attachments">Attachments</button>`}
      ${wfSectionActive(draft, "related") ? "" : `<button class="button button-quiet" type="button" data-wf-add-section="related">Related Cards</button>`}
    </div>`;

  const textSectionsHtml = draft.textSections.filter((sec) => sec.id !== primary.id).map((sec) => `
    <div class="wf-text-section">
      <div class="wf-block-head"><h2>Text section</h2><button class="text-button" type="button" data-wf-remove-text="${escapeHtml(sec.id)}">Remove section</button></div>
      <label>Section heading<input data-wf-text-heading="${escapeHtml(sec.id)}" value="${escapeHtml(sec.heading)}"></label>
      <label>Content<textarea data-wf-text-content="${escapeHtml(sec.id)}" rows="3">${escapeHtml(sec.content)}</textarea></label>
    </div>`).join("");

  const primaryEvidence = wfPrimaryEvidence(draft);
  const setupSummary = `
    <div class="wf-setup-summary">
      <div class="wf-summary-line"><span>Evidence</span><strong>${escapeHtml(primaryEvidence ? primaryEvidence.name : (draft.evidenceFileIds && draft.evidenceFileIds.length ? draft.evidenceFileIds.length + " evidence files" : "No source evidence"))}</strong></div>
      <div class="wf-summary-line"><span>Card title</span><strong>${escapeHtml(shownTitle || "-")}</strong></div>
      <div class="wf-summary-line"><span>Hierarchy</span><strong>${escapeHtml(pathLabel || "-")}</strong></div>
      <div class="wf-summary-line"><span>Keywords</span><strong>${escapeHtml(((draft.proposedCardKeywords && draft.proposedCardKeywords.length) ? draft.proposedCardKeywords : (draft.keywords || [])).join(" · "))}</strong></div>
      <button class="text-button" type="button" data-wf-edit-setup>Edit setup</button>
    </div>`;

  const sections = [];
  if (draft.textSections.length > 1) sections.push(`<section class="wf-build-block"><h2>Text sections</h2>${textSectionsHtml}</section>`);
  wfDraftTables(draft).forEach((table, index) => sections.push(`<section class="wf-build-block" data-wf-table-editor="${index}">${renderTableProposal(table, index)}</section>`));
  wfDraftFlows(draft).forEach((flow, index) => sections.push(`<section class="wf-build-block" data-wf-flow-editor="${index}">${renderFlowProposal({ flow })}</section>`));
  if (wfSectionActive(draft, "attachments")) sections.push(`<section class="wf-build-block">${renderAttachmentsEditor(draft)}</section>`);
  if (wfSectionActive(draft, "related")) sections.push(`<section class="wf-build-block">${renderRelatedEditor(draft)}</section>`);

  // Build-mode card navigation (req 29): Card 1 of 3, don't lose data between cards.
  const buildNav = total > 1 ? `
    <div class="wf-build-nav">
      <button class="button button-quiet" type="button" data-wf-build-prev ${idx > 0 ? "" : "disabled"}>← Previous card</button>
      <div class="wf-build-cards">${wfProposedCards().map((c, i) => `<button class="wf-build-dot${i === idx ? " is-on" : ""}${c.buildStatus === "built" ? " is-built" : ""}" type="button" data-wf-build-goto="${i}" title="${escapeHtml(c.title || ("Card " + (i + 1)))}">${i + 1}</button>`).join("")}</div>
      <button class="button button-quiet" type="button" data-wf-build-next ${idx < total - 1 ? "" : "disabled"}>Next card →</button>
    </div>` : `<div class="wf-build-nav"><span class="wf-hint">Card 1 of 1</span></div>`;

  host.innerHTML = `
    ${wfHeaderHtml("agent", isUpdate ? "Build proposed update" : "Build proposed cards", isUpdate ? `Current approved: ${escapeHtml(target ? target.title : "")}` : "Write each proposed Card's content, then submit the whole batch for Manager review.")}
    ${wfWorkflowStepperHtml(2)}
    ${buildNav}
    ${wfGuideHtml({
      kicker: "STEP 3 · HOW TO FINISH",
      lead: "Complete What is it?, mark ready, then review & submit",
      sub: "The footer tick advances you through every Card. Once all Cards are ready it becomes “Review all cards →”, then you submit the batch to a Manager.",
      required: [
        { label: "Write What is it? (required to mark ready)", done: !!wfPrimaryContent(draft).trim() },
        { label: "Fill any added section (or remove it)", done: wfIncompleteBuildSections(draft).length === 0 },
        { label: "Every Card marked ready", done: wfProposedCards().every((c) => c.buildStatus === "built") },
      ],
      optional: ["Add text / table / flow / attachments sections (must be filled if added)", "Add related cards (must be filled if added)", "Note to Manager"],
    })}
    <div class="form-layout build-layout">
      <div class="surface form-surface">
        ${setupSummary}
        <div class="wf-build-primary"><h2>What is it?</h2><label>Heading<input data-wf-text-heading="${escapeHtml(primary.id)}" value="${escapeHtml(primary.heading)}"></label>${isUpdate ? `<div class="wf-current-approved"><small>CURRENT APPROVED</small><span>${escapeHtml(target ? target.summary : "")}</span></div>` : ""}<label>What is this information about?<textarea data-wf-text-content="${escapeHtml(primary.id)}" rows="4" placeholder="What is this information about?">${escapeHtml(primary.content || "")}</textarea></label></div>
        ${keywordHtml}
        <hr>
        <div class="wf-optional-block">
          <div class="wf-optional-head">
            <h2>Optional additions</h2>
            <span class="wf-hint">Optional · skip if not needed. Any section you add must be filled in before you can mark the card ready (or remove it).</span>
          </div>
          ${addSectionBar}
          ${sections.length ? `<div class="wf-build-sections">${sections.join("")}</div>` : `<p class="empty-state">No optional sections added yet. Use the buttons above to add a text section, table, process flow, attachments, or related cards.</p>`}
        </div>
        <label>Note to Manager (optional · workflow only, not published)<textarea id="wfNote" rows="2">${escapeHtml(draft.noteToManager || "")}</textarea></label>
        ${renderEffectiveDate(draft)}
      </div>
    </div>
    ${wfSaveStatusFooterHtml(batch, computeBuildFooterLabel(draft, isUpdate))}`;
  bindWfHeader(host);
  bindBuildStep(host, draft, isUpdate);
}

function bindBuildStep(host, draft, isUpdate) {
  const kwArr = () => {
    if (!draft.proposedCardKeywords) draft.proposedCardKeywords = [];
    return draft.proposedCardKeywords;
  };
  const mirrorToKeywords = () => { draft.keywords = kwArr().slice(); };
  // Build-mode card navigation.
  $$("[data-wf-build-prev]", host).forEach((b) => b.addEventListener("click", () => {
    if (wfState.currentCardIndex > 0) { wfSelectCardIndex(wfState.currentCardIndex - 1); wfSaveBeforeNavigation(); renderBuildStep(host); }
  }));
  $$("[data-wf-build-next]", host).forEach((b) => b.addEventListener("click", () => {
    if (wfState.currentCardIndex < wfProposedCards().length - 1) { wfSelectCardIndex(wfState.currentCardIndex + 1); wfSaveBeforeNavigation(); renderBuildStep(host); }
  }));
  $$("[data-wf-build-goto]", host).forEach((b) => b.addEventListener("click", () => {
    const i = Number(b.dataset.wfBuildGoto);
    if (i >= 0 && i < wfProposedCards().length && i !== wfState.currentCardIndex) { wfSelectCardIndex(i); wfSaveBeforeNavigation(); renderBuildStep(host); }
  }));
  $$("[data-wf-edit-setup]", host).forEach((b) => b.addEventListener("click", () => {
    wfSaveBeforeNavigation();
    wfState.step = "setup";
    renderAgentWorkflow();
  }));
  $$("[data-wf-add-build-kw]", host).forEach((b) => b.addEventListener("click", () => openBuildKeywordInline(host, draft)));
  $$("[data-wf-kw-toggle]", host).forEach((b) => b.addEventListener("click", () => {
    const kw = b.dataset.wfKwToggle;
    const arr = kwArr();
    const idx = arr.indexOf(kw);
    if (idx >= 0) arr.splice(idx, 1); else arr.push(kw);
    mirrorToKeywords();
    // A newly-toggled proposed keyword not in approved set is a NEW proposal too.
    if (idx < 0 && !isKnownKeyword(kw)) {
      draft.suggestedNewKeywords = draft.suggestedNewKeywords || [];
      if (!draft.suggestedNewKeywords.some((s) => s.term === kw)) draft.suggestedNewKeywords.push({ term: kw, status: "pending" });
      draft.keywordProvenance[kw] = "NEW_KEYWORD_PROPOSAL";
    }
    wfRevertBuildStatus(draft); wfMarkUnsaved(); renderBuildStep(host);
  }));
  $$("[data-wf-add-section]", host).forEach((b) => b.addEventListener("click", () => {
    const kind = b.dataset.wfAddSection;
    if (kind === "related" && !(draft.relatedCards && draft.relatedCards.length)) {
      // Reuse the Related Knowledge already found for THIS card during Set Up.
      const cached = draft.matchCache || (draft.searched ? knowledgeContext(draft, draft.hierarchyPath.length ? draft.hierarchyPath[draft.hierarchyPath.length - 1].id : "root") : { exact: [], related: [] });
      const candidates = [...(cached.exact || []), ...(cached.related || [])];
      draft.relatedCards = draft.relatedCards || [];
      wfActivateSection(draft, "related");
      if (candidates.length) {
        const suggested = candidates
          .filter((r) => !draft.relatedCards.some((x) => x.ref === r.card.ref))
          .slice(0, 6)
          .map((r) => ({ ref: r.card.ref, title: r.card.title, reason: `Matched ${r.matchedCount} of ${r.totalActive} keywords`, fromSetup: true }));
        wfState.relatedSetupSuggestions = suggested;
        draft.relatedCards = [...draft.relatedCards, ...suggested];
        draft.buildStatus = "built";
        wfMarkUnsaved(); renderBuildStep(host);
        return;
      }
      openWfPickModal((card) => {
        if (!draft.relatedCards) draft.relatedCards = [];
        if (draft.relatedCards.some((r) => r.ref === card.ref)) { showToast(`${card.ref} already suggested`); return; }
        draft.relatedCards.push({ ref: card.ref, title: card.title, reason: "" });
        draft.buildStatus = "built";
        wfMarkUnsaved(); renderBuildStep(host);
      });
      return;
    }
    if (kind === "text") draft.textSections.push({ id: workflowUuid(), heading: "New section", content: "", order: draft.textSections.length, primary: false });
    else if (kind === "table") wfDraftTables(draft).push({ id: workflowUuid(), title: "Proposed table", columns: ["Column 1", "Column 2"], rows: [["", ""]] });
    else if (kind === "flow") { wfDraftFlows(draft).push({ ...createDefaultFlow(), id: workflowUuid() }); wfState.flowSelectedNodeId = null; }
    else if (kind === "attachments" && !wfSectionActive(draft, "attachments")) { draft.attachments = draft.attachments || []; wfActivateSection(draft, "attachments"); }
    wfSyncStructuredMirrors(draft);
    draft.buildStatus = "built";
    wfMarkUnsaved(); renderBuildStep(host);
  }));
  $$("[data-wf-text-heading]", host).forEach((el) => el.addEventListener("input", (e) => {
    const sec = draft.textSections.find((s) => s.id === el.dataset.wfTextHeading);
    if (sec) { sec.heading = e.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); refreshBuildFooter(host, draft); }
  }));
  $$("[data-wf-text-content]", host).forEach((el) => el.addEventListener("input", (e) => {
    const sec = draft.textSections.find((s) => s.id === el.dataset.wfTextContent);
    if (sec) { sec.content = e.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); refreshBuildFooter(host, draft); }
  }));
  $$("[data-wf-remove-text]", host).forEach((b) => b.addEventListener("click", () => {
    draft.textSections = draft.textSections.filter((s) => s.id !== b.dataset.wfRemoveText);
    wfRevertBuildStatus(draft);
    wfMarkUnsaved(); renderBuildStep(host);
  }));
  host.querySelector("#wfNote").addEventListener("input", (event) => { draft.noteToManager = event.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); });
  bindEffectiveDate(host, draft);
  $$('[data-wf-table-editor]', host).forEach((editor, index) => bindTableEditor(editor, draft, { table: wfDraftTables(draft)[index], footerHost: host, refresh: () => renderBuildStep(host) }));
  $$('[data-wf-flow-editor]', host).forEach((editor, index) => bindFlowEditor(editor, draft, { flow: wfDraftFlows(draft)[index], pageHost: host, refresh: () => renderBuildStep(host) }));
  if (wfSectionActive(draft, "attachments")) bindAttachEditor(host, draft);
  if (wfSectionActive(draft, "related")) bindRelatedEditor(host, draft);
  bindSaveFooter(host, draft, () => {
    if (!isUpdate && !(draft.title && draft.title.trim())) { showToast("Set the card title in Set Up New Card first"); return; }
    if (!wfPrimaryContent(draft).trim()) { showToast("Complete What is it? before continuing"); return; }
    const incompleteSections = wfIncompleteBuildSections(draft);
    if (incompleteSections.length) {
      showToast(`Complete the added ${incompleteSections.join(", ")} before continuing, or remove the section`);
      return;
    }
    draft.buildStatus = "built";
    // Require every proposed card to be built before Review All.
    const unbuilt = wfProposedCards().findIndex((c) => c.buildStatus !== "built");
    if (unbuilt >= 0) {
      wfSelectCardIndex(unbuilt);
      renderBuildStep(host);
      showToast(`Card ${unbuilt + 1} still needs building · complete its What is it?`);
      return;
    }
    wfSaveBeforeNavigation();
    wfState.step = "overview";
    wfSelectCardIndex(0);
    renderAgentWorkflow();
});
}

// Editors shared by the Build step and the update composer call this to refresh
// whatever step is actually active (the composer renders at wfState.step ===
// "setup" for updates, so a plain renderBuildStep would clobber the composer).
function refreshActiveStep(host) {
  if (wfState.type === "update" && wfState.step === "setup" && wfState.updateComposing) {
    renderUpdateComposerStep(host);
    return;
  }
  renderBuildStep(host);
}

// Inline "Add keyword" mini-form for the Build step. Writes directly into
// proposedCardKeywords (single source of truth carried over from Set Up).
function openBuildKeywordInline(host, draft, rerender) {
  const holder = host.querySelector("#wfAddBuildKwInline");
  if (!holder) return;
  holder.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "wf-inline-add";
  wrap.innerHTML = `
    <label>New keyword<input id="wfBuildNewKeywordInput" placeholder="Type a keyword·" aria-label="Type a keyword"></label>
    <button class="button" type="button" data-wf-add-build-kw-done>Add</button>
    <button class="text-button" type="button" data-wf-add-build-kw-cancel>Cancel</button>`;
  holder.appendChild(wrap);
  const input = wrap.querySelector("#wfBuildNewKeywordInput");
  if (input) input.focus();
  const done = () => {
    const v = (input.value || "").trim();
    if (!v) return;
    if (!draft.proposedCardKeywords) draft.proposedCardKeywords = [];
    if (!draft.proposedCardKeywords.some((k) => k.toLowerCase() === v.toLowerCase())) {
      draft.proposedCardKeywords.push(v);
      draft.keywords = draft.proposedCardKeywords.slice();
      if (!isKnownKeyword(v)) {
        draft.suggestedNewKeywords = draft.suggestedNewKeywords || [];
        if (!draft.suggestedNewKeywords.some((s) => s.term === v)) draft.suggestedNewKeywords.push({ term: v, status: "pending" });
        draft.keywordProvenance[v] = "NEW_KEYWORD_PROPOSAL";
      }
    }
    wfRevertBuildStatus(draft); wfMarkUnsaved(); (rerender || renderBuildStep)(host);
  };
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); done(); } });
  wrap.querySelector("[data-wf-add-build-kw-done]").addEventListener("click", done);
  wrap.querySelector("[data-wf-add-build-kw-cancel]").addEventListener("click", () => holder.innerHTML = "");
}

function renderEffectiveDate(draft) {
  const explicit = draft.effectiveDate === "date";
  return `
    <label>Proposed effective date
      <select id="wfEffectiveMode">
        <option value="immediate" ${draft.effectiveDate === "immediate" ? "selected" : ""}>Effective immediately</option>
        <option value="unknown" ${draft.effectiveDate === "unknown" ? "selected" : ""}>Date unknown</option>
        <option value="date" ${draft.effectiveDate === "date" ? "selected" : ""}>Specific date/time</option>
      </select>
    </label>
    <div data-wf-effective-when${explicit ? "" : " hidden"}>
      <label>Proposed date and time (local time)<input id="wfEffectiveDateValue" type="datetime-local" step="1" value="${escapeHtml(draft.effectiveDateValue || "")}"${explicit ? " required" : " disabled"}></label>
      <p class="wf-hint">Local wall-clock time, with no timezone conversion. This is a proposal for Manager review, not automatic scheduling.</p>
    </div>`;
}

function bindEffectiveDate(host, draft) {
  const mode = host.querySelector("#wfEffectiveMode");
  const input = host.querySelector("#wfEffectiveDateValue");
  if (!mode || !input) return;
  mode.addEventListener("change", () => {
    draft.effectiveDate = mode.value;
    const explicit = mode.value === "date";
    host.querySelector("[data-wf-effective-when]").hidden = !explicit;
    input.disabled = !explicit;
    input.required = explicit;
    wfRevertBuildStatus(draft);
    wfMarkUnsaved();
  });
  input.addEventListener("input", () => {
    draft.effectiveDateValue = input.value;
    wfRevertBuildStatus(draft);
    wfMarkUnsaved();
  });
}

// Return an actionable error for the shared submission gate, or an empty string.
function validateEffectiveDates(batch) {
  for (const [index, draft] of (batch.proposedCards || []).entries()) {
    const mode = draft.effectiveDate || "immediate";
    if (!["immediate", "unknown", "date"].includes(mode)) return `Card ${index + 1}: choose a valid effective-date option.`;
    if (mode !== "date") continue;
    const value = draft.effectiveDateValue || "";
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})(?::(\d{2}))?$/.exec(value);
    if (match) {
      const [, year, month, day, hour, minute, second] = match.map((part, i) => i ? Number(part || 0) : part);
      const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
      const days = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      if (year > 0 && month >= 1 && month <= 12 && day >= 1 && day <= days[month - 1] && hour < 24 && minute < 60 && second < 60) continue;
    }
    return `Card ${index + 1}: enter a valid proposed date and time, or choose Effective immediately or Date unknown.`;
  }
  return "";
}

// ---- Table proposal editor ----

function renderTableProposal(table, index) {
  return `
    <div class="wf-block-head"><h2>Table${index ? " " + (index + 1) : ""}</h2><button class="text-button" type="button" data-wf-remove-table>Remove section</button></div>
    <label>Table title<input id="wfTableTitle" value="${escapeHtml(table.title)}"></label>
    <div class="table-wrap wf-table-editor">
      <table>
        <thead><tr>${table.columns.map((col, ci) => `<th><input data-wf-col-head="${ci}" value="${escapeHtml(col)}" aria-label="Column ${ci + 1}"></th>`).join("")}</tr></thead>
        <tbody>${table.rows.map((row, ri) => `<tr>${row.map((cell, ci) => `<td><input data-wf-cell="${ri}:${ci}" value="${escapeHtml(cell)}" aria-label="Row ${ri + 1} column ${ci + 1}"></td>`).join("")}</tr>`).join("")}</tbody>
      </table>
    </div>
    <div class="action-row">
      <button class="button" type="button" data-wf-add-row>+ Row</button>
      <button class="button button-quiet" type="button" data-wf-remove-row ${table.rows.length > 1 ? "" : "disabled"}>- Row</button>
      <button class="button" type="button" data-wf-add-col>+ Column</button>
      <button class="button button-quiet" type="button" data-wf-remove-col ${table.columns.length > 1 ? "" : "disabled"}>- Column</button>
    </div>`;
}

function bindTableEditor(host, draft, opts) {
  const table = opts && opts.table;
  if (!table) return;
  const refresh = (opts && opts.refresh) || (() => refreshActiveStep(host));
  const footerHost = (opts && opts.footerHost) || host;
  $$("#wfTableTitle", host).forEach((el) => el.addEventListener("input", (e) => { table.title = e.target.value; wfMarkUnsaved(draft); refreshBuildFooter(footerHost, draft); }));
  $$("[data-wf-col-head]", host).forEach((el) => el.addEventListener("input", (e) => {
    const ci = Number(el.dataset.wfColHead);
    table.columns[ci] = e.target.value;
    wfMarkUnsaved(draft);
    refreshBuildFooter(footerHost, draft);
  }));
  $$("[data-wf-cell]", host).forEach((el) => el.addEventListener("input", (e) => {
    const [ri, ci] = el.dataset.wfCell.split(":").map(Number);
    if (table.rows[ri]) table.rows[ri][ci] = e.target.value;
    wfMarkUnsaved(draft);
    refreshBuildFooter(footerHost, draft);
  }));
  $$("[data-wf-add-row]", host).forEach((b) => b.addEventListener("click", () => {
    table.rows.push(table.columns.map(() => ""));
    wfMarkUnsaved(draft); refresh();
  }));
  $$("[data-wf-remove-row]", host).forEach((b) => b.addEventListener("click", () => {
    if (table.rows.length <= 1) return;
    table.rows.pop();
    wfMarkUnsaved(draft); refresh();
  }));
  $$("[data-wf-add-col]", host).forEach((b) => b.addEventListener("click", () => {
    table.columns.push(`Column ${table.columns.length + 1}`);
    table.rows.forEach((r) => r.push(""));
    wfMarkUnsaved(draft); refresh();
  }));
  $$("[data-wf-remove-col]", host).forEach((b) => b.addEventListener("click", () => {
    if (table.columns.length <= 1) return;
    table.columns.pop();
    table.rows.forEach((r) => r.pop());
    wfMarkUnsaved(draft); refresh();
  }));
  $$("[data-wf-remove-table]", host).forEach((b) => b.addEventListener("click", () => {
    draft.tables = wfDraftTables(draft).filter((item) => item !== table);
    wfSyncStructuredMirrors(draft);
    wfRevertBuildStatus(draft);
    wfMarkUnsaved(draft); refresh();
  }));
}

// ---- Flow proposal editor (structured, not JSON) ----

// Flow renderer is defined with the visual nodes/edges implementation at the end
// of this module, after shared workflow helpers are available.

// Flow bindings are defined with the visual nodes/edges implementation below.

// ---- Attachments editor ----

function renderAttachmentsEditor(draft) {
  const files = draft.attachments || [];
  return `
    <div class="wf-block-head"><h2>Proposed published attachments</h2><button class="text-button" type="button" data-wf-remove-attachments>Remove section</button></div>
    <p class="wf-hint">These are proposed Knowledge Card attachments, not source evidence. Up to 10 files, 25 MB each. Allowed: PDF, DOCX, XLSX, CSV, PPTX, TXT, PNG, JPG/JPEG, WEBP, EML, MSG.</p>
    <div class="drop-zone small-drop" data-wf-drop><span class="drop-symbol">+</span><strong>Drop files here</strong><span>Metadata is persisted in the prototype; full binary storage needs production IT.</span><button class="button" type="button" data-wf-choose-files>Choose files</button></div>
    <div class="file-queue">
      ${files.length ? files.map((file, i) => `
        <div class="file-row">
          <span class="file-icon">${escapeHtml(file.extension.toUpperCase())}</span>
          <span><strong>${escapeHtml(file.name)}</strong><small>${escapeHtml(file.sizeLabel || formatFileSize(file.size))}${file.sizeLabel ? " (" + escapeHtml(formatFileSize(file.size)) + ")" : ""} · ${escapeHtml(file.label || "Supporting")}</small></span>
          <select aria-label="Label ${escapeHtml(file.name)}" data-wf-file-label="${i}"><option ${file.label === "Main" ? "selected" : ""}>Main</option><option ${file.label === "Supporting" ? "selected" : ""}>Supporting</option><option ${file.label === "Table source" ? "selected" : ""}>Table source</option><option ${file.label === "Flow reference" ? "selected" : ""}>Flow reference</option></select>
          <button class="text-button" type="button" data-wf-remove-file="${i}">Remove</button>
        </div>`).join("")
      : `<p class="empty-state">No files added.</p>`}
    </div>`;
}

function bindAttachEditor(host, draft) {
  if (!draft.attachments) draft.attachments = [];
  host.querySelector("[data-wf-choose-files]")?.addEventListener("click", () => { selectedFileKind = "wf-attachment"; $("#filePicker").click(); });
  const zone = host.querySelector("[data-wf-drop]");
  if (zone) {
    zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("is-dragging"); });
    zone.addEventListener("dragleave", () => zone.classList.remove("is-dragging"));
    zone.addEventListener("drop", (e) => { e.preventDefault(); zone.classList.remove("is-dragging"); addWorkflowAttachmentFiles(e.dataTransfer.files); });
  }
  $$("[data-wf-file-label]", host).forEach((select) => select.addEventListener("change", () => {
    draft.attachments[Number(select.dataset.wfFileLabel)].label = select.value;
    wfMarkUnsaved(draft);
  }));
  $$("[data-wf-remove-file]", host).forEach((b) => b.addEventListener("click", () => {
    draft.attachments.splice(Number(b.dataset.wfRemoveFile), 1);
    wfMarkUnsaved(draft);
    refreshActiveStep(host);
  }));
  $$("[data-wf-remove-attachments]", host).forEach((b) => b.addEventListener("click", () => {
    draft.attachments = null;
    wfDeactivateSection(draft, "attachments");
    wfRevertBuildStatus(draft);
    wfMarkUnsaved(draft);
    refreshActiveStep(host);
  }));
}

// ---- Related cards editor (Agent suggestions only) ----

function renderRelatedEditor(draft) {
  const related = draft.relatedCards || [];
  const setupItems = related.filter((r) => r.fromSetup);
  const manualItems = related.filter((r) => !r.fromSetup);
  const row = (r, i, tag) => `
      <div class="wf-related-row">
        <span class="related-ref">${escapeHtml(r.ref)}</span>
        <span><strong>${escapeHtml(r.title)}</strong>${tag ? `<small>${escapeHtml(tag)}</small>` : ""}</span>
        <button class="text-button" type="button" data-wf-remove-related="${i}">Remove</button>
      </div>`;
  return `
    <div class="wf-block-head"><h2>Related Cards (Agent suggestions)</h2><button class="text-button" type="button" data-wf-remove-related-section>Remove section</button></div>
    <p class="wf-hint">These are suggestions only. A Manager decides later whether a relationship becomes official.</p>
    ${setupItems.length ? `<span class="eyebrow">SUGGESTED FROM SETUP</span>${setupItems.map((r, i) => row(r, i, "Suggested from setup matches")).join("")}` : ""}
    ${manualItems.length ? `<span class="eyebrow">MANUALLY ADDED</span>${manualItems.map((r, i) => row(r, related.indexOf(r), "")).join("")}` : ""}
    ${!related.length ? `<p class="empty-state">No related-card suggestions yet.</p>` : ""}
    <div class="action-row"><button class="button" type="button" data-wf-add-related>+ Suggest related card</button></div>`;
}

function bindRelatedEditor(host, draft) {
if (!draft.relatedCards) draft.relatedCards = [];
  $$("[data-wf-add-related]", host).forEach((b) => b.addEventListener("click", () => openWfPickModal((card) => {
    if (draft.relatedCards.some((r) => r.ref === card.ref)) { showToast(`${card.ref} already suggested`); return; }
    draft.relatedCards.push({ ref: card.ref, title: card.title, reason: "" });
    wfMarkUnsaved(draft);
    refreshActiveStep(host);
  })));
  $$("[data-wf-remove-related]", host).forEach((b) => b.addEventListener("click", () => {
    draft.relatedCards.splice(Number(b.dataset.wfRemoveRelated), 1);
    wfMarkUnsaved(draft);
    refreshActiveStep(host);
  }));
  $$("[data-wf-remove-related-section]", host).forEach((b) => b.addEventListener("click", () => {
    draft.relatedCards = null;
    wfDeactivateSection(draft, "related");
    wfRevertBuildStatus(draft);
    wfMarkUnsaved(draft);
    refreshActiveStep(host);
  }));
}

// ============================================================================
// SECTIONS STEP (Update Existing · current vs proposed)
// ============================================================================

function renderSectionsStep(host) {
  const draft = wfCurrentDraft();
  const target = wfState.targetCard || (draft.targetCardRef ? cards.find((c) => c.ref === draft.targetCardRef) : null);
  if (!target) { wfState.step = "search"; renderAgentWorkflow(); return; }

  const sectionOptions = buildSectionOptions(target);
  const checked = (key) => wfState.selectedSections.has(key);

  host.innerHTML = `
    ${wfHeaderHtml("agent", `Choose what to change on ${target.ref}`, `Current approved: ${escapeHtml(target.title)}`)}
    <div class="form-layout">
      <div class="surface form-surface">
        <div class="wf-current-card"><span class="result-ref">${escapeHtml(target.ref)}</span><strong>${escapeHtml(target.title)}</strong><small>${escapeHtml(target.path)} · Version ${target.version || 1}</small></div>
        <h2>Select sections to propose changes for</h2>
        <div class="check-grid">
          ${sectionOptions.map((opt) => `<label><input type="checkbox" data-wf-select-section="${opt.key}" ${checked(opt.key) ? "checked" : ""}> ${escapeHtml(opt.label)}</label>`).join("")}
        </div>
        <button class="button button-primary" type="button" data-wf-goto-section-edits>Continue to current vs proposed →</button>
      </div>
      <aside class="surface quiet-aside"><h2>Why sections?</h2><p>One update request can modify several sections. The recorded source supports the request; current approved content stays visible until a Manager Draft is accepted.</p></aside>
    </div>`;
  bindWfHeader(host);
  $$("[data-wf-select-section]", host).forEach((el) => el.addEventListener("change", () => {
    if (el.checked) wfState.selectedSections.add(el.dataset.wfSelectSection);
    else wfState.selectedSections.delete(el.dataset.wfSelectSection);
  }));
  const go = host.querySelector("[data-wf-goto-section-edits]");
  if (go) go.addEventListener("click", () => {
    if (wfState.selectedSections.size === 0) { showToast("Select at least one section to change"); return; }
    wfState.step = "build";
    renderAgentWorkflow();
  });
}

function buildSectionOptions(card) {
  const opts = [{ key: "summary", label: "What is it?" }];
  const sections = card.sections || {};
  if (sections.table) opts.push({ key: "table", label: "Table" });
  if (sections.flow) opts.push({ key: "flow", label: "Process Flow" });
  if (sections.attachments && sections.attachments.length) opts.push({ key: "attachments", label: "Attachments" });
  if (sections.related && sections.related.length) opts.push({ key: "related", label: "Related Cards" });
  opts.push({ key: "text", label: "Text section(s)" });
  opts.push({ key: "hierarchy", label: "Hierarchy / path" });
  opts.push({ key: "keywords", label: "Keywords" });
  return opts;
}

// ============================================================================
// UPDATE COMPOSER (Set up update · one continuous in-place card)
//
// One card-based step replaces the split setup ? sections ? build ? overview
// flow for updates. The approved card is deep-copied into the proposed card
// (nothing about the live card changes), the Agent amends only selected
// sections, and the proposal is sent for Manager approval directly from the
// composer. The Back button always returns to the originating card/home.
// ============================================================================

function updateSectionKeys(card) {
  // Fixed set so a section the approved card LACKS can still be proposed
  // (e.g. adding a brand-new Text/Table/Flow/Attachments section to the update).
  return ["summary", "keywords", "hierarchy", "text", "table", "flow", "attachments", "related", "source"];
}

function hierarchyPathForCard(card) {
  if (!card || !card.path) return [];
  const out = [];
  let folder = hierarchy;
  const segments = String(card.path).split("/").map((s) => s.trim()).filter(Boolean);
  for (const seg of segments) {
    const norm = normalize(seg);
    const child = ((folder && folder.children) || []).find((c) => normalize(c.name) === norm);
    if (!child) { out.push({ id: "", name: seg }); break; }
    out.push({ id: child.id, name: child.name });
    folder = child;
  }
  return out;
}

// Approved cards store Process Flow as { title, path[], branches{} } (a tree);
// proposed cards store it as { title, nodes[], edges[] } (a DAG). Convert the
// approved shape into the editor shape so the copied flow is truly editable.
function flowToProposed(flow) {
  if (!flow || !Array.isArray(flow.path)) return null;
  const nodes = [];
  const edges = [];
  const path = flow.path || [];
  const targetIdOf = { };
  path.forEach((n, i) => { targetIdOf[n.id] = "path"; nodes.push({ id: n.id, type: n.decision ? "decision" : "step", title: n.title || "", detail: n.detail || "" }); });
  for (let i = 0; i < path.length - 1; i++) {
    edges.push({ id: workflowUuid(), sourceNodeId: path[i].id, targetNodeId: path[i + 1].id, label: "" });
  }
  const branches = flow.branches || {};
  path.forEach((n) => {
    const opts = branches[n.id];
    if (!Array.isArray(opts)) return;
    opts.forEach((b) => {
      if (!b || !b.id) return;
      nodes.push({ id: b.id, type: b.decision ? "decision" : "step", title: b.title || "", detail: b.detail || "" });
      edges.push({ id: workflowUuid(), sourceNodeId: n.id, targetNodeId: b.id, label: b.label || "" });
    });
  });
  return { title: flow.title || "Proposed process flow", nodes, edges };
}

function approvedBytesLabel(sizeStr) {
  const s = String(sizeStr == null ? "" : sizeStr).trim();
  const m = s.match(/^([\d.]+)\s*(B|KB|MB|GB)?$/i);
  if (!m) return 0;
  const n = parseFloat(m[1]);
  const unit = (m[2] || "B").toUpperCase();
  const mult = { B: 1, KB: 1024, MB: 1024 * 1024, GB: 1024 * 1024 * 1024 }[unit] || 1;
  return Math.round(n * mult);
}

// System copies the approved card EXACTLY into the proposed card (titles,
// keywords, summary, location, table, flow, attachments, related). The Agent
// then amends that copy; nothing is touched on the live card.
function cloneCardToProposed(card, pc) {
  if (!card || !pc) return pc;
  const sections = card.sections || {};
  pc.title = card.title || "";
  pc.proposedCardKeywords = (card.keywords || []).slice();
  pc.keywords = pc.proposedCardKeywords.slice();
  pc.proposedCardKeywords.forEach((k) => { pc.keywordProvenance[k] = "MANUAL"; });
  pc.matchingTerms = pc.proposedCardKeywords.slice();
  pc.titleDerivedTerms = [];
  pc.suppressedTitleTerms = [];
  pc.suggestedNewKeywords = [];
  if (!wfPrimarySection(pc)) pc.textSections.push({ id: workflowUuid(), heading: "What is it?", content: "", order: 0, primary: true });
  wfPrimarySection(pc).heading = "What is it?";
  wfPrimarySection(pc).content = card.summary || "";
  pc.hierarchyPath = hierarchyPathForCard(card);
  pc.hierarchyPathLabel = hierarchyPathFromDraft(pc) || card.path || "";
  pc.tables = wfSectionTables(sections).map((table) => ({ ...JSON.parse(JSON.stringify(table)), id: table.id || workflowUuid() }));
  pc.flows = wfSectionFlows(sections).map((flow) => ({ ...flowToProposed(flow), id: flow.id || workflowUuid() })).filter(Boolean);
  wfSyncStructuredMirrors(pc);
  pc.attachments = (sections.attachments || []).map((a) => ({
    name: a.name || "",
    extension: a.type || "",
    label: a.role || "Supporting",
    size: approvedBytesLabel(a.size),
    sizeLabel: a.size || "",
  }));
  pc.relatedCards = (sections.related || []).map((r) => ({ ref: r.ref, title: r.title, reason: r.reason || "" }));
  pc.targetCardRef = card.ref;
  pc.baseVersion = card.version || 1;
  pc.baseHierarchyPath = card.path || "";
  pc.buildStatus = "built";
  pc.setupStatus = "ready";
  if (pc.attachments.length) wfActivateSection(pc, "attachments");
  if (pc.relatedCards.length) wfActivateSection(pc, "related");
  return pc;
}

// Build the approved-card path model ({title, path, branches}) from an editable
// flow DAG (nodes[]/edges[]). Inverse of flowToProposed: the main chain follows
// the UNLABELED outgoing edge of each node; labeled outgoing edges are the
// decision branches rendered as pills under that node · exactly what
// flowPathHtml shows on the approved card.
function flowDagToPathModel(flow) {
  if (!flow || !Array.isArray(flow.nodes) || !flow.nodes.length) return null;
  const byId = new Map((flow.nodes || []).map((n) => [n.id, n]));
  const out = {};
  (flow.edges || []).forEach((e) => {
    if (!e.sourceNodeId || !e.targetNodeId) return;
    (out[e.sourceNodeId] = out[e.sourceNodeId] || []).push(e);
  });
  const incoming = {};
  (flow.edges || []).forEach((e) => { incoming[e.targetNodeId] = (incoming[e.targetNodeId] || 0) + 1; });
  const start = (flow.nodes || []).find((n) => !incoming[n.id] && (n.type === "step" || n.type === "decision")) || flow.nodes[0];
  const mainIds = [];
  const visited = new Set();
  let cur = start;
  while (cur && !visited.has(cur.id)) {
    visited.add(cur.id);
    const node = byId.get(cur.id);
    if (!node) break;
    mainIds.push(node.id);
    const main = (out[cur.id] || []).find((e) => String(e.label || "").trim() === "");
    cur = main ? (byId.get(main.targetNodeId) || null) : null;
  }
  const toPathNode = (node) => ({ id: node.id, title: node.title || "", detail: node.detail || "", decision: node.type === "decision" });
  const path = mainIds.map((id) => toPathNode(byId.get(id))).filter(Boolean);
  const mainSet = new Set(mainIds);
  const branchPath = (targetId) => {
    const nodes = [];
    const branchVisited = new Set(mainSet);
    let node = byId.get(targetId) || null;
    while (node && !branchVisited.has(node.id)) {
      branchVisited.add(node.id);
      nodes.push(toPathNode(node));
      const main = (out[node.id] || []).find((e) => String(e.label || "").trim() === "");
      node = main ? (byId.get(main.targetNodeId) || null) : null;
    }
    return nodes;
  };
  const branches = {};
  mainIds.forEach((id) => {
    const labeled = (out[id] || []).filter((edge) => String(edge.label || "").trim() !== "");
    if (!labeled.length) return;
    branches[id] = labeled.map((edge) => {
      const nodes = branchPath(edge.targetNodeId);
      const first = nodes[0] || { id: edge.targetNodeId, title: "", detail: "", decision: false };
      return { ...first, label: edge.label || "", path: nodes };
    });
  });
  return { title: flow.title || "Proposed process flow", path, branches };
}

function flowProposalFingerprint(flow) {
  if (!flow) return null;
  const nodes = (flow.nodes || []).map((n) => ({ id: n.id, type: n.type, title: n.title || "", detail: n.detail || "" }));
  const edges = (flow.edges || []).map((e) => ({ s: e.sourceNodeId, t: e.targetNodeId, label: e.label || "" }));
  return { title: flow.title || "", nodes, edges };
}

// Whether the cloned amendment actually differs from the approved card for a key.
function updateSectionChanged(pc, target, key) {
  const ts = (target && target.sections) || {};
  if (key === "summary") return (wfPrimaryContent(pc) || "").trim() !== ((target && target.summary) || "").trim();
  if (key === "keywords") {
    const a = ((pc.proposedCardKeywords && pc.proposedCardKeywords.length) ? pc.proposedCardKeywords : (pc.keywords || [])).map((x) => String(x).toLowerCase()).slice().sort();
    const b = ((target && target.keywords) || []).map((x) => String(x).toLowerCase()).slice().sort();
    return a.join("\u0001") !== b.join("\u0001");
  }
  if (key === "hierarchy") {
    const a = String(pc.hierarchyPathLabel || hierarchyPathFromDraft(pc) || "").toLowerCase().replace(/\s+/g, " ").trim();
    const b = String((target && target.path) || "").toLowerCase().replace(/\s+/g, " ").trim();
    return a !== b;
  }
  if (key === "table") {
    const proposed = wfDraftTables(pc).filter((table) => !(table.rows || []).length || (table.title || "").trim() !== "Proposed table" || (table.columns || []).join("\u0001") !== "Column 1\u0001Column 2" || !(table.rows[0] || []).every((cell) => !String(cell || "").trim()));
    const comparable = (tables) => tables.map(({ id, ...table }) => table);
    return JSON.stringify(comparable(proposed)) !== JSON.stringify(comparable(wfSectionTables(ts)));
  }
  if (key === "flow") {
    const proposed = wfDraftFlows(pc).filter((flow) => (flow.nodes || []).length).map(flowProposalFingerprint);
    const approved = wfSectionFlows(ts).map(flowToProposed).filter(Boolean).map(flowProposalFingerprint);
    return JSON.stringify(proposed) !== JSON.stringify(approved);
  }
  if (key === "attachments") {
    const a = (pc.attachments || []).map((x) => `${x.name}|${x.label || ""}|${approvedBytesLabel(x.size)}`).sort().join("\u0001");
    const b = (ts.attachments || []).map((x) => `${x.name}|${x.role || ""}|${approvedBytesLabel(x.size)}`).sort().join("\u0001");
    return a !== b;
  }
  if (key === "related") {
    const a = (pc.relatedCards || []).map((x) => `${x.ref}|${x.reason || ""}`).sort().join("\u0001");
    const b = (ts.related || []).map((x) => `${x.ref}|${x.reason || ""}`).sort().join("\u0001");
    return a !== b;
  }
  if (key === "source") return String(pc.sourceTitle || "").trim() !== String((target && target.sourceTitle) || "").trim();
  if (key === "text") {
    const mine = (pc.textSections || []).filter((s) => !s.primary && (s.heading || s.content || "").trim()).map((s) => `${s.heading || ""}\u0001${s.content || ""}`);
    const theirs = (((target || {}).sections || {}).textSections || []).filter((s) => !s.primary && (s.heading || s.content || "").trim()).map((s) => `${s.heading || ""}\u0001${s.content || ""}`);
    return JSON.stringify(mine) !== JSON.stringify(theirs);
  }
  return false;
}

function updateProposedValue(pc, key) {
  if (key === "summary") return wfPrimaryContent(pc) || "";
  if (key === "keywords") return ((pc.proposedCardKeywords && pc.proposedCardKeywords.length) ? pc.proposedCardKeywords : (pc.keywords || [])).slice();
  if (key === "hierarchy") return (pc.hierarchyPath || []).map((n) => ({ ...n }));
  if (key === "table") return wfDraftTables(pc).map((table) => JSON.parse(JSON.stringify(table)));
  if (key === "flow") return wfDraftFlows(pc).map((flow) => JSON.parse(JSON.stringify(flow)));
  if (key === "attachments") return (pc.attachments || []).map((a) => ({ ...a }));
  if (key === "related") return (pc.relatedCards || []).map((r) => ({ ...r }));
  if (key === "source") return (pc.sourceTitle || "");
  if (key === "text") return (pc.textSections || []).filter((s) => !s.primary && (s.heading || s.content || "").trim()).map((s) => ({ heading: s.heading || "", content: s.content || "" }));
  return null;
}

// At-a-glance scope: which sections this update actually touches (and which are
// brand new vs modified), so the Agent sees "that update happened in this section
// only" right on the amend card.
function wfUpdateScopeInfo(draft, target) {
  const ts = (target && target.sections) || {};
  const out = [];
  updateSectionKeys(target).forEach((k) => {
    const changed = updateSectionChanged(draft, target, k);
    if (!changed) { out.push({ key: k, state: "same" }); return; }
    let isNew = false;
    if (k === "table") isNew = !ts.table && !!(draft.table && (draft.table.rows || []).length);
    else if (k === "flow") isNew = !ts.flow && !!(draft.flow && (draft.flow.nodes || []).length);
    else if (k === "attachments") isNew = !(ts.attachments || []).length && !!(draft.attachments || []).length;
    else if (k === "related") isNew = !(ts.related || []).length && !!(draft.relatedCards || []).length;
    else if (k === "text") isNew = !((ts.textSections || []).some((s) => !s.primary && (s.heading || s.content || "").trim()));
    out.push({ key: k, state: isNew ? "new" : "changed" });
  });
  return out;
}

function refreshUpdateScope(host, draft, target) {
  const chips = host.querySelector("#wfUpdateScopeChips");
  if (!chips) return;
  const info = wfUpdateScopeInfo(draft, target);
  const changed = info.filter((i) => i.state !== "same");
  if (!changed.length) {
    chips.innerHTML = `<span class="wf-scope-note">No changes yet · the update would keep the approved card exactly as it is.</span>`;
  } else {
    chips.innerHTML = `<span class="wf-scope-note">This update touches ONLY:</span>` +
      changed.map((i) => `<span class="wf-scope-chip is-${i.state}">${escapeHtml(kLabel(i.key))}${i.state === "new" ? " · new" : ""}</span>`).join("");
  }
  host.querySelectorAll("[data-wf-scope-tag]").forEach((tag) => {
    const item = info.find((i) => i.key === tag.dataset.wfScopeTag);
    const state = item ? item.state : "same";
    tag.className = "wf-scope-tag is-" + state;
    tag.textContent = state === "new" ? "New · not on approved card" : state === "changed" ? "Will update" : "As approved";
  });
}

function updateHierarchyPickerHtml(pc) {
  return LocationSelector.render(pc.hierarchyPath, { legacyUpdate: true });
}

function renderUpdateComposerStep(host) {
  const batch = wfBatch();
  const draft = wfCurrentCard();
  const target = wfState.targetCard;
  if (!target || !draft) { wfState.step = "search"; renderUpdateSearchStep(host); return; }
  const currentKw = (draft.proposedCardKeywords && draft.proposedCardKeywords.length) ? draft.proposedCardKeywords : (draft.keywords || []);
  if (!draft.attachments) draft.attachments = [];
  wfActivateSection(draft, "attachments");
  if (!draft.sourceTitle && target.sourceTitle) draft.sourceTitle = target.sourceTitle;

const fields = [];
  const composerOpen = wfState.composerOpenEditors || (wfState.composerOpenEditors = {});
  const isOpen = (k) => !!composerOpen[k];
  const editorToggle = (k) => `<button class="button button-quiet wf-edit-toggle" type="button" data-wf-toggle-editor="${k}" aria-expanded="${isOpen(k) ? "true" : "false"}">${isOpen(k) ? "Close" : "Edit"}</button>`;
  const sectionShell = (key, inner) => `<section class="wf-edit-section">
      <div class="wf-scope-row"><span class="wf-scope-label">${escapeHtml(kLabel(key))}</span><span class="wf-scope-tag" data-wf-scope-tag="${key}">As approved</span>${editorToggle(key)}</div>
      <div class="wf-scope-editor${isOpen(key) ? "" : " is-collapsed"}">${inner}</div>
    </section>`;
  // One separated box per amend part. Only parts the approved card actually has
  // are shown here; anything the card lacks is offered on the "Add more to this
  // card" line below instead (e.g. a card with no source has no Source box).
  const metaShell = (label, inner, tagKey = "", hint = "") => `<section class="wf-edit-section wf-meta-box">
      <div class="wf-scope-row"><span class="wf-scope-label">${label}</span>${tagKey ? `<span class="wf-scope-tag" data-wf-scope-tag="${tagKey}">As approved</span>` : ""}${hint ? `<span class="wf-hint">${hint}</span>` : ""}</div>
      <div class="wf-edit-field">${inner}</div>
    </section>`;
  const hasSource = !!(target.sourceTitle);

  // Section-focused amend (opened from "Suggest update" on one sector): the
  // composer shows ONLY that sector, with the approved copy above as reference
  // and the same sector below ready to edit. Clear "You are working on X" copy
  // makes the focused sector unmistakable.
  const focusKey = (wfState.type === "update" && wfState.updateOrigin && wfState.updateOrigin.target && ["table", "flow", "attachments", "related"].includes(wfState.updateOrigin.target)) ? wfState.updateOrigin.target : null;
  let focusLabel = focusKey ? (sectionTargetLabels[focusKey] || kLabel(focusKey)) : "";

  if (!focusKey) {
  // Part 1 · Card details (summary and keywords are always on a card).
  fields.push(metaShell("Card details", `
      <div class="wf-edit-label">Summary <span class="wf-scope-tag" data-wf-scope-tag="summary">As approved</span></div>
      <textarea data-wf-update-summary rows="5" placeholder="What is this information about?">${escapeHtml(wfPrimaryContent(draft))}</textarea>
      <div class="wf-edit-label">Keywords <span class="wf-scope-tag" data-wf-scope-tag="keywords">As approved</span> <span class="wf-hint">click a chip to remove it, or add a new one</span></div>
      <div class="kw-chips">${currentKw.length ? currentKw.map((k) => `<button class="kw-chip is-on" type="button" data-wf-kw-toggle="${escapeHtml(k)}" title="Click to remove ${escapeHtml(k)}">${escapeHtml(k)} x</button>`).join("") : `<span class="wf-hint">No keywords on the approved card.</span>`}</div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-add-build-kw>+ Add a keyword</button></div>
      <div id="wfAddBuildKwInline"></div>`));

  // Part 2 · Location (every card lives somewhere in the hierarchy).
  fields.push(metaShell("Location", `${updateHierarchyPickerHtml(draft)}<p class="wf-hint">Pick a different location to move this card, or leave it where it is.</p>`, "hierarchy"));

  // Part 3 · Source / reference, ONLY when the approved card has one (or the
  // Agent just added it via the line below). Cards that never had a source show
  // no box; the "+ Add source / reference" line reveals it.
  if (hasSource || (focusKey ? false : composerOpen["source"])) fields.push(metaShell("Source / reference", `<input id="wfUpdateSource" value="${escapeHtml(draft.sourceTitle || "")}" placeholder="e.g. Policy manual 2026 · Cigna reimbursement form · clinical guideline">`, "source", "optional · add or change the source so it is seen in a glance"));

  // Part 4 · Effective date (workflow field, always part of the submission).
  fields.push(metaShell("Effective date", renderEffectiveDate(draft)));

  // Part 5 · Note to Manager (workflow field, never published).
  fields.push(metaShell("Note to Manager", `<textarea id="wfNote" rows="2">${escapeHtml(draft.noteToManager || "")}</textarea>`, "", "optional · workflow only, not published"));
  }

// Section-focused amend: show ONLY the amended sector. The approved content is
  // shown above (read-only reference) and the same sector is editable below, so
  // it is always clear which sector the Agent is working on.
  const tables = wfDraftTables(draft);
  const flows = wfDraftFlows(draft);
  const extraTexts = (draft.textSections || []).filter((s) => !s.primary);
  if (focusKey) {
    composerOpen[focusKey] = true;
    const editorInner = focusKey === "table"
      ? `${tables.map((table, index) => `<div data-wf-table-editor="${index}">${renderTableProposal(table, index)}</div>`).join("")}`
      : focusKey === "flow"
        ? `${flows.map((flow, index) => `<div data-wf-flow-editor="${index}">${renderFlowProposal({ flow })}</div>`).join("")}`
        : focusKey === "attachments"
          ? renderAttachmentsEditor(draft)
          : renderRelatedEditor(draft);
    const approvedRef = cardSectionBody(target, focusKey);
    fields.push(`
      <div class="wf-focus-banner">
        <strong>You are working on: ${escapeHtml(focusLabel)}</strong>
        <span>Only this section changes · every other part of ${escapeHtml(target.ref)} stays exactly as approved.</span>
      </div>
      <section class="wf-edit-section wf-focus-reference">
        <div class="wf-scope-row"><span class="wf-scope-label">Currently on the card · ${escapeHtml(focusLabel)}</span><span class="wf-hint">approved content, for reference</span></div>
        <div class="wf-scope-editor">${approvedRef}</div>
      </section>
      ${sectionShell(focusKey, editorInner)}`);
  } else {
  // Content sections ("sectors"): render ONLY what the approved card actually
  // has. Each known section is its own clearly separated box, collapsed until
  // its Edit button is pressed. Sections the card lacks are added through the
  // "Add more" line below, so nothing here pretends to exist when it does not.
  if (extraTexts.length) {
    fields.push(sectionShell("text", `${extraTexts.map((sec) => `
      <div class="wf-edit-text-block">
        <input data-wf-text-heading="${sec.id}" value="${escapeHtml(sec.heading || "")}" placeholder="Section heading - e.g. Steps to follow">
        <textarea data-wf-text-content="${sec.id}" rows="3" placeholder="Write this section's content here.">${escapeHtml(sec.content || "")}</textarea>
      </div>`).join("")}`));
  }
  if (tables.length) fields.push(sectionShell("table", `${tables.map((table, index) => `<div data-wf-table-editor="${index}">${renderTableProposal(table, index)}</div>`).join("")}`));
  if (flows.length) fields.push(sectionShell("flow", `${flows.map((flow, index) => `<div data-wf-flow-editor="${index}">${renderFlowProposal({ flow })}</div>`).join("")}`));
  if ((draft.attachments || []).length) fields.push(sectionShell("attachments", renderAttachmentsEditor(draft)));
  if ((draft.relatedCards || []).length) fields.push(sectionShell("related", renderRelatedEditor(draft)));

  // Add line: append anything the approved card does not have (or extra copies
  // of a section it does), multiple times, just like building a card. What is
  // filled in becomes part of this update and shows in the scope strip.
  fields.push(`
    <section class="wf-edit-section wf-edit-add">
      <div class="wf-scope-row"><span class="wf-scope-label">Add more to this card</span></div>
      <div class="action-row">
        ${!hasSource ? `<button class="button button-quiet" type="button" data-wf-composer-add="source">+ Add source / reference</button>` : ""}
        <button class="button button-quiet" type="button" data-wf-composer-add="text">+ Add text section</button>
        <button class="button button-quiet" type="button" data-wf-composer-add="table">+ Add table</button>
        <button class="button button-quiet" type="button" data-wf-composer-add="flow">+ Add process flow</button>
        <button class="button button-quiet" type="button" data-wf-composer-add="attachments">+ Add files</button>
        <button class="button button-quiet" type="button" data-wf-composer-add="related">+ Add related card</button>
      </div>
      <p class="wf-hint">Add sections that were not on the approved card, or extra copies of one that was. Fill them in and they become part of this update.</p>
    </section>`);
  }

  host.innerHTML = `
    <div class="wf-update-top">
      <div>
        <span class="eyebrow">Set up update</span>
        <h1>Amend <span class="wf-top-ref">${escapeHtml(target.ref)}</span></h1>
        <p>${focusKey ? `You are amending only the ${escapeHtml(focusLabel)} of this card · everything else stays exactly as approved.` : "Edit the approved card here · only what you actually change is proposed, and nothing is published until a Manager accepts it."}</p>
      </div>
      <button class="button button-quiet" type="button" data-wf-back>← Back</button>
    </div>
    <section class="wf-update-composer">
      <header class="wf-edit-card-head">
        <div class="wf-edit-identity">
          <span class="wf-ref-pill">${escapeHtml(target.ref)}</span>
          <span class="wf-edit-path">${escapeHtml(target.path)}</span>
          <span class="dot">·</span><span>Version ${target.version || 1}</span>
        </div>
        <h2 class="wf-edit-title">${escapeHtml(target.title)}</h2>
      </header>
      <div class="wf-update-scope">
        <span class="wf-scope-title">Where this update happens</span>
        <div class="wf-update-scope-body" id="wfUpdateScopeChips"></div>
      </div>
      <div class="wf-edit-body">${fields.join("")}</div>
      ${wfSaveStatusFooterHtml(batch, "Send for approval →")}
      <div class="wf-privacy-inline" id="wfUpdatePrivacyPanel" hidden>
        <label class="privacy-check"><input type="checkbox" id="wfComposerPrivacy"> I confirm this amendment does not contain patient-identifiable or case-specific information.</label>
        <div class="action-row">
          <button class="button button-quiet" type="button" data-wf-update-cancel-privacy>Cancel</button>
          <button class="button button-primary" type="button" data-wf-update-confirm-send>Confirm &amp; send →</button>
        </div>
      </div>
    </section>`;

  // The composer edits the real card in place: section helpers that would remove
  // a section here (or open card/flow chrome) are stripped so the only actions
  // are content edits · removal of an approved section is out of scope for an update.
  $$("[data-section-update]", host).forEach((b) => b.remove());
  $$("[data-flow-expand]", host).forEach((b) => b.remove());
  $$("[data-wf-remove-table]", host).forEach((b) => b.remove());
  $$("[data-wf-remove-flow]", host).forEach((b) => b.remove());
  $$("[data-wf-remove-attachments]", host).forEach((b) => b.remove());
  $$("[data-wf-remove-related-section]", host).forEach((b) => b.remove());
  // The approved content shown as reference stays read-only: no search box, no
  // card/action buttons, no flow detail panel that belongs to the card view.
  $$("label.table-search", host).forEach((b) => b.remove());
  $$("#flowNodeDetail", host).forEach((b) => b.remove());
  $$("[data-toast]", host).forEach((b) => b.remove());
  $$("[data-open-card]", host).forEach((b) => b.remove());
  $$("[data-flow-node]:not([data-wf-flow-editor] [data-flow-node])", host).forEach((b) => b.replaceWith(document.createTextNode(b.textContent)));

  bindUpdateComposer(host, draft, target);
  refreshUpdateScope(host, draft, target);
}

function bindUpdateComposer(host, draft, target) {
  const batch = wfBatch();
  bindWfHeader(host);

  $$("[data-wf-kw-toggle]", host).forEach((b) => b.addEventListener("click", () => {
    const kw = b.dataset.wfKwToggle;
    if (!draft.proposedCardKeywords) draft.proposedCardKeywords = [];
    const idx = draft.proposedCardKeywords.indexOf(kw);
    if (idx >= 0) draft.proposedCardKeywords.splice(idx, 1);
    else {
      draft.proposedCardKeywords.push(kw);
      if (!isKnownKeyword(kw)) {
        draft.suggestedNewKeywords = draft.suggestedNewKeywords || [];
        if (!draft.suggestedNewKeywords.some((s) => s.term === kw)) draft.suggestedNewKeywords.push({ term: kw, status: "pending" });
        draft.keywordProvenance[kw] = "NEW_KEYWORD_PROPOSAL";
      }
    }
    draft.keywords = draft.proposedCardKeywords.slice();
    draft.matchingTerms = draft.proposedCardKeywords.slice();
    wfRevertBuildStatus(draft); wfMarkUnsaved(); renderUpdateComposerStep(host);
  }));
  $$("[data-wf-add-build-kw]", host).forEach((b) => b.addEventListener("click", () => openBuildKeywordInline(host, draft, () => renderUpdateComposerStep(host))));

  $$("[data-wf-update-summary]", host).forEach((el) => el.addEventListener("input", (e) => {
    wfPrimarySection(draft).content = e.target.value;
    wfRevertBuildStatus(draft); wfMarkUnsaved();
  }));

  LocationSelector.bind(host, (path) => {
    draft.hierarchyPath = path;
    draft.hierarchyPathLabel = hierarchyPathFromDraft(draft);
    wfRevertBuildStatus(draft); wfMarkUnsaved(); renderUpdateComposerStep(host);
  });

  bindEffectiveDate(host, draft);
  host.querySelector("#wfNote")?.addEventListener("input", (event) => { draft.noteToManager = event.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); });
  host.querySelector("#wfUpdateSource")?.addEventListener("input", (event) => { draft.sourceTitle = event.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); });

  $$('[data-wf-table-editor]', host).forEach((editor, index) => bindTableEditor(editor, draft, { table: wfDraftTables(draft)[index], refresh: () => renderUpdateComposerStep(host) }));
  $$('[data-wf-flow-editor]', host).forEach((editor, index) => bindFlowEditor(editor, draft, { flow: wfDraftFlows(draft)[index], pageHost: host, refresh: () => renderUpdateComposerStep(host) }));
$$('[data-wf-composer-add]', host).forEach((button) => button.addEventListener("click", () => {
    const kind = button.dataset.wfComposerAdd;
    if (kind === "text") {
      if (!Array.isArray(draft.textSections)) draft.textSections = [];
      draft.textSections.push({ id: workflowUuid(), heading: "", content: "", order: draft.textSections.length, primary: false });
    } else if (kind === "table") {
      wfDraftTables(draft).push({ id: workflowUuid(), title: "Proposed table", columns: ["Column 1", "Column 2"], rows: [["", ""]] });
    } else if (kind === "flow") {
      wfDraftFlows(draft).push({ ...createDefaultFlow(), id: workflowUuid() });
    } else if (kind === "attachments") {
      if (!draft.attachments) draft.attachments = [];
      wfActivateSection(draft, "attachments");
    } else if (kind === "related") {
      if (!draft.relatedCards) draft.relatedCards = [];
      wfActivateSection(draft, "related");
    }
    const open = wfState.composerOpenEditors || (wfState.composerOpenEditors = {});
    open[kind] = true;
    wfSyncStructuredMirrors(draft); wfMarkUnsaved(); renderUpdateComposerStep(host);
  }));
  $$("[data-wf-toggle-editor]", host).forEach((b) => b.addEventListener("click", () => {
    const open = wfState.composerOpenEditors || (wfState.composerOpenEditors = {});
    const k = b.dataset.wfToggleEditor;
    if (open[k]) delete open[k]; else open[k] = true;
    renderUpdateComposerStep(host);
  }));
  $$("[data-wf-text-heading]", host).forEach((el) => el.addEventListener("input", (e) => {
    const sec = (draft.textSections || []).find((s) => s.id === el.dataset.wfTextHeading);
    if (sec) { sec.heading = e.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); }
  }));
  $$("[data-wf-text-content]", host).forEach((el) => el.addEventListener("input", (e) => {
    const sec = (draft.textSections || []).find((s) => s.id === el.dataset.wfTextContent);
    if (sec) { sec.content = e.target.value; wfRevertBuildStatus(draft); wfMarkUnsaved(); }
  }));
  if (host.querySelector("[data-wf-drop]")) bindAttachEditor(host, draft);
  bindRelatedEditor(host, draft);

  // Live "where this update happens" scope, refreshed on every keystroke.
  host.addEventListener("input", () => refreshUpdateScope(host, draft, target));
  host.addEventListener("change", () => refreshUpdateScope(host, draft, target));

  const openPrivacy = () => {
    const panel = host.querySelector("#wfUpdatePrivacyPanel");
    if (!panel) return;
    panel.hidden = false;
    const box = host.querySelector("#wfComposerPrivacy");
    panel.scrollIntoView({ behavior: "smooth", block: "center" });
    if (box) box.focus();
  };
  bindSaveFooter(host, draft, openPrivacy);

  $$("[data-wf-update-cancel-privacy]", host).forEach((b) => b.addEventListener("click", () => {
    const panel = host.querySelector("#wfUpdatePrivacyPanel");
    if (panel) panel.hidden = true;
  }));

  $$("[data-wf-update-confirm-send]", host).forEach((b) => b.addEventListener("click", () => {
    const keys = updateSectionKeys(target);
    const changedKeys = keys.filter((k) => updateSectionChanged(draft, target, k));
    if (!changedKeys.length) {
      renderUpdateComposerStep(host);
      showToast("No change yet · edit one of the sections on the card, then send for approval");
      return;
    }
    const privacy = host.querySelector("#wfComposerPrivacy");
    if (!privacy || !privacy.checked) { showToast("Confirm the privacy statement before sending"); if (privacy) privacy.focus(); return; }
    const sectionChanges = {};
    changedKeys.forEach((k) => { sectionChanges[k] = { action: "MODIFY", proposed: updateProposedValue(draft, k) }; });
    batch.privacyConfirmedAt = wfNow();
    batch.effectiveDate = draft.effectiveDate;
    batch.effectiveDateValue = draft.effectiveDateValue;
    batch.sourceTitle = draft.sourceTitle || "";
    batch.sectionChanges = sectionChanges;
    batch.updateSelected = changedKeys.slice();
    wfState.selectedSections = new Set(changedKeys);
    submitApprovalRequest();
  }));
}

// ============================================================================
// OVERVIEW / SUBMIT (Agent)
// ============================================================================

function renderOverviewStep(host) {
  const batch = wfBatch();
  const isUpdate = wfState.type === "update";
  const target = wfState.targetCard;
  const cards = wfProposedCards();

  // One compact summary block per proposed Card (req 31).
  const cardBlock = (pc, i) => {
    const primaryEvidence = wfPrimaryEvidence(pc);
    const textCount = (pc.textSections || []).filter((s) => !s.primary).length;
    const evidenceIds = pc.evidenceFileIds || [];
    const attachments = pc.attachments || [];
    const relatedCards = pc.relatedCards || [];
    return `
      <div class="review-card-block">
        <div class="review-card-head"><span class="review-card-num">Card ${i + 1}</span><span class="review-card-actions"><button class="button button-quiet" type="button" data-wf-preview-proposed="${i}">Preview card</button><button class="text-button" type="button" data-wf-edit-card="${i}">Edit Card</button></span></div>
        <div class="review-line"><strong>Title</strong><span>${escapeHtml(pc.title || "-")}</span></div>
        <div class="review-line"><strong>Hierarchy</strong><span>${escapeHtml(pc.hierarchyPathLabel || "-")}</span></div>
        <div class="review-line"><strong>Keywords</strong><span>${escapeHtml(((pc.keywords && pc.keywords.length) ? pc.keywords : (pc.proposedCardKeywords || [])).join(", ") || "-")}</span></div>
        <div class="review-line"><strong>Evidence</strong><span>${primaryEvidence ? escapeHtml(primaryEvidence.name) : `<em>No source evidence attached</em>`}${evidenceIds.length > 1 ? ` · +${evidenceIds.length - 1} more` : ""}</span></div>
        <div class="review-line"><strong>Sections</strong><span>What is it?${pc.table ? " · Table" : ""}${pc.flow ? " · Process Flow" : ""}${attachments.length ? " · " + attachments.length + " attachment(s)" : ""}${relatedCards.length ? " · " + relatedCards.length + " related" : ""}${textCount ? " · " + textCount + " text section(s)" : ""}</span></div>
        ${relatedCards.length ? `<div class="review-line"><strong>Related suggestions</strong><span>${relatedCards.map((r) => escapeHtml(r.ref)).join(", ")}</span></div>` : ""}
        ${pc.suggestedNewKeywords && pc.suggestedNewKeywords.length ? `<div class="review-line"><strong>New keywords (Manager review)</strong><span>${pc.suggestedNewKeywords.map((s) => escapeHtml(s.term)).join(", ")}</span></div>` : ""}
        ${pc.noteToManager ? `<div class="review-line"><strong>Note to Manager</strong><span>${escapeHtml(pc.noteToManager)}</span></div>` : ""}
      </div>`;
  };

  host.innerHTML = `
    ${wfHeaderHtml("agent", isUpdate ? `Review update for ${target ? target.ref : ""}` : "Review all cards", isUpdate ? "Confirm the privacy confirmation, then submit for review." : `Confirm privacy, then submit all ${cards.length} card(s) for review. Each becomes its own Request within one submission batch.`)}
    <div class="form-layout">
      <div class="surface form-surface">
        ${isUpdate ? `
          <h2>${`Update existing card ${target ? target.ref : ""}`}</h2>
          ${cards.map((pc, i) => cardBlock(pc, i)).join("")}` : `
          <h2>Review all cards</h2>
          ${cards.map((pc, i) => cardBlock(pc, i)).join("")}`}
        ${isUpdate ? `<div class="review-line"><strong>Changed sections</strong><span>${target ? [...wfState.selectedSections].map((k) => kLabel(k)).join(", ") : "None selected"}</span></div>
          <div class="review-line"><strong>Proposed effective date</strong><span>${effectiveDateLabel(cards[0] || {})}</span></div>` : ""}
        <hr>
        <label class="privacy-check"><input type="checkbox" id="wfPrivacy">I confirm this submission does not contain patient-identifiable or case-specific information${cards.length > 1 ? ` and covers all ${cards.length} proposed card(s), all source evidence and all proposed attachments` : ""}.</label>
        <div class="action-row">
          <button class="button" type="button" data-wf-save-draft>Save draft</button>
          ${isUpdate
            ? `<button class="button button-primary" type="button" data-wf-submit>Submit for review</button>`
            : `<button class="button button-primary" type="button" data-wf-submit>Submit all for review${cards.length > 1 ? ` (${cards.length} cards)` : ""}</button>`}
        </div>
      </div>
      <aside class="surface quiet-aside"><h2>What happens next</h2><ol><li>Each proposed Card becomes an immutable Request snapshot (REQ-####).</li><li>${cards.length > 1 ? `They are linked by one submission batch (SB-####) so you and Managers can see they were submitted together, while each is reviewed independently.` : `A manager reviews current vs proposed and creates a Manager Draft or rejects with a reason.`}</li><li>Submission is impossible without the privacy confirmation.</li><li>${isUpdate ? "Rows and proposed attachments are proposals only." : "Rows and proposed attachments are proposals only."}</li></ol></aside>
    </div>`;
  bindWfHeader(host);
  $$("[data-wf-save-draft]", host).forEach((b) => b.addEventListener("click", () => { saveAgentDraftRecord(batch); showToast(`Draft ${batch.id} saved`); }));
  $$("[data-wf-preview-proposed]", host).forEach((b) => b.addEventListener("click", () => {
    const pc = cards[Number(b.dataset.wfPreviewProposed)];
    if (!pc) return;
    openKnowledgePreview(proposedCardPreview(pc), { eyebrow: "PROPOSED CARD", label: `${pc.title || ("Card " + (Number(b.dataset.wfPreviewProposed) + 1))} · pre-publish preview` });
  }));
  $$("[data-wf-edit-card]", host).forEach((b) => b.addEventListener("click", () => {
    wfSelectCardIndex(Number(b.dataset.wfEditCard));
    wfState.step = "build";
    renderAgentWorkflow();
  }));
  const submit = host.querySelector("[data-wf-submit]");
  if (submit) submit.addEventListener("click", () => {
    // Validate every card.
    for (let i = 0; i < cards.length; i++) {
      const pc = cards[i];
      if (!pc.title || !pc.title.trim()) { showToast(`Card ${i + 1} needs a title`); return; }
      if (!wfPrimaryContent(pc).trim()) { showToast(`Card ${i + 1} needs What is it? content`); return; }
    }
    const privacy = host.querySelector("#wfPrivacy");
    if (!privacy || !privacy.checked) { showToast("Confirm the privacy statement before submitting"); if (privacy) privacy.focus(); return; }
    batch.privacyConfirmedAt = wfNow();
    submitApprovalRequest();
  });
}

function kLabel(key) {
  const map = { summary: "Summary", text: "Text section(s)", table: "Table", flow: "Process Flow", attachments: "Attachments", related: "Related Cards", hierarchy: "Hierarchy", keywords: "Keywords", source: "Source / reference" };
  return map[key] || key;
}

function effectiveDateLabel(draft) {
  if (!draft) return "Effective immediately";
  if (draft.effectiveDate === "immediate") return "Effective immediately";
  if (draft.effectiveDate === "unknown") return "Date unknown";
  return draft.effectiveDateValue || "Specific date/time";
}

function submitApprovalRequest() {
  const batch = wfBatch();
  if (!batch) return;
  const effectiveDateError = validateEffectiveDates(batch);
  if (effectiveDateError) { showToast(effectiveDateError); return; }
  if ((batch.proposedCards || []).some((pc) => !HierarchyManager.validPath(pc.hierarchyPath)
    || (pc.suggestedTopic?.parentNodeId && !findNode(hierarchy, pc.suggestedTopic.parentNodeId, [])))) {
    showToast("A card location is no longer valid. Choose its current location again before submitting.");
    return;
  }
  batch.updatedAt = wfNow();
  saveAgentDraftRecord(batch);

  // Allocate one submission batch id for the whole submission (req 32).
  const submissionBatchId = nextWorkflowId("SB");
  batch.batchId = submissionBatchId;
  batch.submissionBatchId = submissionBatchId;
  const isUpdate = batch.type === "UPDATE_CARD";
  const requests = [];

  (batch.proposedCards || []).forEach((pc, idx) => {
    const evidence = (pc.evidenceFileIds || []).map(wfEvidenceById).filter(Boolean).map((f) => ({ name: f.name, size: f.size, extension: f.extension, sourceType: f.sourceTypeApplied }));
    const request = {
      id: nextWorkflowId("REQ"),
      status: "SUBMITTED",
      type: batch.type,
      submissionBatchId,
      submissionIndex: idx,
      sourceAgentDraftId: batch.id,
      title: pc.title || "",
      summary: wfPrimaryContent(pc) || "",
      sourceType: (evidence[0] && evidence[0].sourceType) || "other",
      sourceTitle: (evidence[0] && evidence[0].name) || "",
      sourceFiles: evidence,
      keywords: ((pc.keywords && pc.keywords.length) ? pc.keywords : (pc.proposedCardKeywords || [])).slice(),
      matchingKeywords: (pc.proposedCardKeywords || []).slice(),
      proposedCardKeywords: (pc.proposedCardKeywords || []).slice(),
      suggestedNewKeywords: (pc.suggestedNewKeywords || []).length ? (pc.suggestedNewKeywords).map((s) => ({ ...s })) : [],
      hierarchyPath: (pc.hierarchyPath || []).map((n) => ({ ...n })),
      hierarchyPathLabel: pc.hierarchyPathLabel || hierarchyPathFromDraft(pc),
      suggestedTopic: pc.suggestedTopic ? JSON.parse(JSON.stringify(pc.suggestedTopic)) : null,
      textSections: (pc.textSections || []).map((s) => ({ ...s })),
      tables: wfDraftTables(pc).map((table) => JSON.parse(JSON.stringify(table))),
      flows: wfDraftFlows(pc).map((flow) => JSON.parse(JSON.stringify(flow))),
      table: wfDraftTables(pc)[0] ? JSON.parse(JSON.stringify(wfDraftTables(pc)[0])) : null,
      flow: wfDraftFlows(pc)[0] ? JSON.parse(JSON.stringify(wfDraftFlows(pc)[0])) : null,
      attachments: (pc.attachments || []).map((a) => ({ ...a })),
      relatedCards: (pc.relatedCards || []).map((r) => ({ ...r })),
      noteToManager: pc.noteToManager || "",
      targetCardRef: (pc.targetCardRef || batch.targetCardRef) || "",
      baseVersion: pc.baseVersion || batch.baseVersion || 0,
      baseHierarchyPath: pc.baseHierarchyPath || batch.baseHierarchyPath || "",
      sectionChanges: batch.sectionChanges && Object.keys(batch.sectionChanges).length ? JSON.parse(JSON.stringify(batch.sectionChanges)) : {},
      effectiveDate: pc.effectiveDate || batch.effectiveDate || "immediate",
      effectiveDateValue: pc.effectiveDateValue || batch.effectiveDateValue || "",
      submitter: CURRENT_AGENT,
      submittedAt: wfNow(),
      privacyConfirmedAt: batch.privacyConfirmedAt || wfNow(),
      parentRequestId: batch.parentRequestId || "",
      links: batch.previousRequest ? [{ id: batch.previousRequest.id, submittedAt: batch.previousRequest.submittedAt, rejected: !!batch.previousRequest.rejectionReason }] : [],
      audit: [],
    };
    RequestRepository.insert(request);
    requests.push(request);
  });

  // Draft is consumed after submission; the batch record is removed.
  AgentDraftRepository.deleteById(batch.id);

  requests.forEach((request, idx) => {
    wfAudit("REQUEST_SUBMITTED", { actor: CURRENT_AGENT, requestId: request.id, draftId: batch.id, cardRef: request.targetCardRef, sector: wfSectorFromPathLabel(request.hierarchyPathLabel), hierarchyPath: request.hierarchyPathLabel, metadata: { submissionBatchId, submissionIndex: idx, batchSize: requests.length } });
  });
  if (batch.parentRequestId && requests[0]) {
    const parent = RequestRepository.findById(batch.parentRequestId);
    if (parent) {
      parent.resubmittedBy = requests[0].id;
      RequestRepository.update(parent);
      wfAudit("REQUEST_RESUBMITTED", { actor: CURRENT_AGENT, requestId: requests[0].id, metadata: { parentRequestId: batch.parentRequestId } });
    }
  }

  wfState.step = "saved";
  updatePendingHeader();
  // Update amendments return straight to the originating card once sent: the
  // Agent leaves the composer instead of parking on a "Done" screen.
  if (isUpdate && requests[0] && wfState.updateOrigin && wfState.updateOrigin.card) {
    wfState.updateComposing = false;
    showToast(`Update ${requests[0].id} sent for approval · back on the card`);
    wfCloseToHome();
    return;
  }
  renderSubmittedConfirmation({ batchId: submissionBatchId, requests });
}

function renderSubmittedConfirmation(payload) {
  const host = $("#createState");
  const requests = payload.requests || [];
  const isBatch = requests.length > 1;
  const first = requests[0] || {};
  host.innerHTML = `
    <div class="page-heading wf-page-heading">
      <div><span class="eyebrow">Submitted for review</span><h1>${isBatch ? `Batch ${escapeHtml(payload.batchId || "")} submitted` : `Request ${escapeHtml(first.id)} submitted`}</h1><p>${isBatch ? `${requests.length} Requests were created and linked by one submission batch. Each will appear in Manager Requests · nothing publishes directly.` : "Your request is now an immutable snapshot and will appear in Manager Requests. Nothing publishes directly."}</p></div>
      <div class="action-row"><button class="button" type="button" data-wf-close aria-label="Close">×</button></div>
    </div>
    <div class="surface form-surface">
      ${isBatch ? `<div class="review-line"><strong>Submission batch</strong><span>${escapeHtml(payload.batchId || "")} · ${requests.length} Cards</span></div>` : `<div class="review-line"><strong>Type</strong><span>${first.type === "UPDATE_CARD" ? "Update existing card" : "New card"}</span></div>`}
      ${requests.map((r) => `<div class="review-line"><strong>${escapeHtml(r.id)}</strong><span>${escapeHtml(r.title || "")} · ${escapeHtml(r.hierarchyPathLabel || "")}${isBatch ? ` · submitted with ${requests.length - 1} other Card(s)` : ""}</span></div>`).join("")}
      <div class="review-line"><strong>Submitted</strong><span>${escapeHtml(wfDisplayTime(first.submittedAt))}</span></div>
      ${first.parentRequestId ? `<div class="review-line"><strong>Revision of</strong><span>${escapeHtml(first.parentRequestId)}</span></div>` : ""}
      <div class="action-row"><button class="button button-primary" type="button" data-wf-done>Done</button></div>
  </div>`;
  $$("[data-wf-close]", host).forEach((b) => b.addEventListener("click", wfCloseToHome));
}

// ---- Pick card modal (related cards, convert, change target) ----

let wfPickCallback = null;
function openWfPickModal(callback) {
  wfPickCallback = callback;
  $("#wfPickResults").innerHTML = `<p class="empty-state">Start typing to search approved cards.</p>`;
  $("#wfPickSearch").value = "";
  $("#wfPickModal").hidden = false;
  $("#wfPickSearch").focus();
}

function renderWfPickResults(query) {
  const q = query.trim();
  const host = $("#wfPickResults");
  if (!q) { host.innerHTML = `<p class="empty-state">Start typing to search approved cards.</p>`; return; }
  const ranked = KnowledgeSearch.search({ query: q, cards })
    .filter((item) => item.score > 0)
    .sort((a, b) => (a.match.type === b.match.type ? b.score - a.score : a.match.type === "direct" ? -1 : 1));
  host.innerHTML = ranked.map(({ card }) => `
    <div class="wf-pick-row"><span class="result-ref">${escapeHtml(card.ref)}</span><span><strong>${escapeHtml(card.title)}</strong><small>${escapeHtml(card.path)}</small></span><button class="button" type="button" data-wf-pick="${escapeHtml(card.ref)}">Choose</button></div>`).join("") || `<p class="empty-state">No approved results.</p>`;
  $$("[data-wf-pick]", host).forEach((b) => b.addEventListener("click", () => {
    const card = cards.find((c) => c.ref === b.dataset.wfPick);
    if (card && wfPickCallback) { wfPickCallback(card); wfPickCallback = null; }
    $("#wfPickModal").hidden = true;
  }));
}

// ============================================================================
// MANAGER REQUESTS
// ============================================================================

const wfManagerState = {
  filter: { status: "all", type: "all", sector: "all", target: "all" },
  search: "",
  sortNewest: true,
  openRequestId: null,
  selected: new Set(),
  newTopicResolution: null,
};



function renderManagerDrafts() {
  const host = document.querySelector('[data-view-panel="drafts"] .list-surface') || document.querySelector('[data-view-panel="drafts"]');
  if (!host) return;
  const drafts = (typeof ManagerDraftRepository !== "undefined" && ManagerDraftRepository.loadAll) ? ManagerDraftRepository.loadAll() : [];
  if (!drafts.length) {
    host.innerHTML = '<div class="page-heading"><span class="eyebrow">Manager workspace</span><h1>Draft Queue</h1><p>No Manager drafts yet. Create one from Agent Requests or from the workflow.</p></div>';
    return;
  }
  let html = '<div class="list-toolbar"><span>' + drafts.length + ' draft(s)</span></div>';
  drafts.slice().reverse().forEach(d => {
    const isUpdate = d.type === "UPDATE_CARD";
    html += '<div class="draft-row"><span class="type-label">' + (isUpdate?"Update":"New") + '</span><span><strong>' + escapeHtml(d.proposedTitle || "Untitled") + '</strong><small>' + escapeHtml(d.id) + ' • ' + escapeHtml(d.resolvedHierarchyPath || "") + '</small></span><span class="status ' + (d.status === "MANAGER_DRAFT" ? "needs" : "ready") + '">' + escapeHtml(d.status || "") + '</span><button class="button" type="button" data-open-mdraft="' + escapeHtml(d.id) + '">Open</button></div>';
  });
  host.innerHTML = html;
  host.querySelectorAll("[data-open-mdraft]").forEach(btn => {
    btn.addEventListener("click", () => { openManagerDraftEditor(btn.dataset.openMdraft); });
  });
}

function renderManagerRequests() {
  if (!managerOnly()) return;
  const host = $("#requestsPanel");
  if (!host) return;
  const req = wfManagerState.openRequestId ? RequestRepository.findById(wfManagerState.openRequestId) : null;
  if (req) { renderRequestDetail(host, req); return; }
  renderRequestsList(host);
}

function requestStatusClass(status) {
  if (status === "SUBMITTED" || status === "IN_REVIEW") return "needs";
  if (status === "DRAFT_CREATED") return "ready";
  if (status === "REJECTED") return "rejected";
  return "needs";
}

function requestSector(request) {
  return wfSectorFromPathLabel(HierarchyManager.pathFor(request));
}

function requestChangedSections(request) {
  if (request.type === "UPDATE_CARD") {
    const base = request.sectionChanges && Object.keys(request.sectionChanges).length ? Object.keys(request.sectionChanges) : [];
    if (base.length) return base;
    return ["summary"];
  }
  return request.table || request.flow || (request.attachments && request.attachments.length) || (request.relatedCards && request.relatedCards.length) ? ["content"] : [];
}

function renderRequestsList(host) {
  const requests = RequestRepository.loadAll().slice().sort((a, b) => (b.submittedAt || "").localeCompare(a.submittedAt || ""));
  const f = wfManagerState.filter;
  const sectors = hierarchy.children;

  const filtered = requests.filter((r) => {
    if (f.status !== "all" && r.status !== f.status) return false;
    if (f.type !== "all" && r.type !== f.type) return false;
    if (f.sector !== "all" && requestSector(r) !== f.sector) return false;
    if (f.target !== "all") {
      const changed = requestChangedSections(r);
      if (f.target === "summary" && !changed.includes("summary")) return false;
      if (f.target === "structured" && !(r.table || r.flow || (r.attachments && r.attachments.length))) return false;
      if (f.target === "hierarchy" && !r.suggestedTopic) return false;
    }
    return true;
  });

  const statusOpts = ["all", "SUBMITTED", "IN_REVIEW", "DRAFT_CREATED", "REJECTED"].map((s) => `<option value="${s}" ${f.status === s ? "selected" : ""}>${s === "all" ? "All statuses" : statusLabel(s)}</option>`).join("");
  const typeOpts = ["all", "NEW_CARD", "UPDATE_CARD"].map((t) => `<option value="${t}" ${f.type === t ? "selected" : ""}>${t === "all" ? "All types" : t === "NEW_CARD" ? "New card" : "Update existing"}</option>`).join("");
  const sectorOpts = `<option value="all" ${f.sector === "all" ? "selected" : ""}>All sectors</option>${sectors.map((s) => `<option value="${s.id}" ${f.sector === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`).join("")}`;
  const targetOpts = ["all", "summary", "structured", "hierarchy"].map((t) => `<option value="${t}" ${f.target === t ? "selected" : ""}>${t === "all" ? "All targets" : t === "summary" ? "Summary" : t === "structured" ? "Structured (table/flow/files)" : "Hierarchy"}</option>`).join("");

  const rowsHtml = filtered.length ? filtered.map((r) => requestRowHtml(r, requests)).join("") : `<p class="empty-state">No requests match the current filters.</p>`;

  host.innerHTML = `
    <div class="page-heading inline-page-heading">
      <div><span class="eyebrow">Manager workspace</span><h1 id="requestsHeading">Agent Requests</h1><p>Review each request, resolve hierarchy, then create a Manager Draft or reject with a reason.</p></div>
      <div class="action-row"><button class="button button-quiet" type="button" data-wf-refresh-requests>Refresh</button></div>
    </div>
    <div class="list-toolbar wf-request-toolbar">
      <div class="wf-filter-row">
        <select data-wf-fstatus aria-label="Filter by status">${statusOpts}</select>
        <select data-wf-ftype aria-label="Filter by type">${typeOpts}</select>
        <select data-wf-fsector aria-label="Filter by sector">${sectorOpts}</select>
        <select data-wf-ftarget aria-label="Filter by target">${targetOpts}</select>
      </div>
      <div class="action-row">
        <button class="button" type="button" data-wf-combine ${wfManagerState.selected.size < 2 ? "disabled" : ""}>Create combined draft (${wfManagerState.selected.size})</button>
      </div>
    </div>
    <div class="surface list-surface">
      ${rowsHtml}
      <div class="list-toolbar"><span class="wf-selected-hint">${wfManagerState.selected.size} selected · select 2+ compatible requests to combine.</span></div>
    </div>`;
  bindRequestsList(host, requests);
}

function requestRowHtml(r) {
  const typeLabel = r.type === "UPDATE_CARD" ? "Update existing card" : "New knowledge card";
  const title = r.type === "UPDATE_CARD" ? (cards.find((c) => c.ref === r.targetCardRef) || {}).title || r.targetCardRef : r.title;
  const changed = requestChangedSections(r).map(kLabel).join(", ") || "-";
  const path = HierarchyManager.pathFor(r);
  const badge = r.suggestedTopic ? `<span class="status needs">NEW HIERARCHY TOPIC SUGGESTED</span>` : "";
  const selected = wfManagerState.selected.has(r.id);

  let cbState = "SUBMITTED", cbsLabel = "Submitted";
  if (r.status === "IN_REVIEW") { cbState = "IN_REVIEW"; cbsLabel = "In review"; }
  else if (r.status === "DRAFT_CREATED") { cbState = "DRAFT_CREATED"; cbsLabel = "Draft created"; }
  else if (r.status === "REJECTED") { cbState = "REJECTED"; cbsLabel = "Rejected"; }

  const reason = r.status === "REJECTED" ? `<small class="wf-reason">Reason: ${escapeHtml(r.rejectionReason || "-")}</small>` : "";

  return `
    <div class="draft-row wf-request-row">
      ${r.status === "SUBMITTED" || r.status === "IN_REVIEW" ? `<input class="wf-select-req" type="checkbox" data-wf-select-req="${escapeHtml(r.id)}" ${selected ? "checked" : ""} aria-label="Select ${escapeHtml(r.id)}">` : `<span class="wf-check-spacer"></span>`}
      <span class="type-label">${typeLabel}</span>
      <span class="wf-request-main">
        <strong>${escapeHtml(r.id)}${r.type === "UPDATE_CARD" ? ` · ${escapeHtml(r.targetCardRef || "")}` : ""}</strong>
        <small>${escapeHtml(title || "")}</small>
        <small>${escapeHtml(path || "")}</small>
        ${r.type === "UPDATE_CARD" ? `<small>Changed: ${escapeHtml(changed)}</small>` : ""}
        ${reason}
      </span>
      <span class="wf-request-side">
        <small>Submitted by ${escapeHtml(r.submitter || "")}</small>
        <small>${escapeHtml(wfDisplayTime(r.submittedAt))}</small>
        <small>${r.sourceTitle ? `Source: ${escapeHtml(r.sourceTitle)}` : ""}</small>
      </span>
      ${badge}
      <span class="status ${requestStatusClass(r.status)}">${cbsLabel}</span>
      <button class="button" type="button" data-wf-open-req="${escapeHtml(r.id)}">Open →</button>
    </div>`;
}

function bindRequestsList(host, requests) {
  $$("[data-wf-refresh-requests]", host).forEach((b) => b.addEventListener("click", () => renderManagerRequests()));
  $$("[data-wf-fstatus]", host).forEach((s) => s.addEventListener("change", () => { wfManagerState.filter.status = s.value; renderManagerRequests(); }));
  $$("[data-wf-ftype]", host).forEach((s) => s.addEventListener("change", () => { wfManagerState.filter.type = s.value; renderManagerRequests(); }));
  $$("[data-wf-fsector]", host).forEach((s) => s.addEventListener("change", () => { wfManagerState.filter.sector = s.value; renderManagerRequests(); }));
  $$("[data-wf-ftarget]", host).forEach((s) => s.addEventListener("change", () => { wfManagerState.filter.target = s.value; renderManagerRequests(); }));
  $$("[data-wf-open-req]", host).forEach((b) => b.addEventListener("click", () => {
    const req = RequestRepository.findById(b.dataset.wfOpenReq);
    if (req && req.status !== "DRAFT_CREATED" && req.status !== "REJECTED") {
      req.status = "IN_REVIEW";
      RequestRepository.update(req);
      wfAudit("REQUEST_OPENED", { actor: CURRENT_MANAGER, requestId: req.id, cardRef: req.targetCardRef, sector: requestSector(req), hierarchyPath: req.hierarchyPathLabel || req.baseHierarchyPath });
    }
    updatePendingHeader();
    wfManagerState.openRequestId = b.dataset.wfOpenReq;
    renderManagerRequests();
  }));
  $$("[data-wf-select-req]", host).forEach((el) => el.addEventListener("change", () => {
    const id = el.dataset.wfSelectReq;
    if (el.checked) wfManagerState.selected.add(id);
    else wfManagerState.selected.delete(id);
    renderManagerRequests();
  }));
  $$("[data-wf-combine]", host).forEach((b) => b.addEventListener("click", () => {
    const selected = wfManagerState.selected;
    if (selected.size < 2) { showToast("Select at least two requests to combine"); return; }
    const combined = [...selected].map((id) => RequestRepository.findById(id)).filter(Boolean);
    const targetKey = (r) => r.type === "UPDATE_CARD" ? r.targetCardRef || "" : `NEW:${HierarchyManager.pathFor(r)}`;
    const keys = new Set(combined.map(targetKey));
    if (keys.size > 1) {
      showWfConfirm("Selected requests do not resolve to the same target. Resolve a common target before combining.", () => {});
      return;
    }
    createCombinedDraft(combined);
  }));
}





// ============================================================================
// MANAGER REQUEST DETAIL + ACTIONS
// ============================================================================

function renderRequestDetail(host, req) {
  const isUpdate = req.type === "UPDATE_CARD";
  const target = isUpdate ? cards.find((c) => c.ref === req.targetCardRef) : null;
  const sector = requestSector(req);

  const backBtn = `<button class="button button-quiet" type="button" data-wf-back-to-list>← Back to requests</button>`;

  const contextHtml = `
    <div class="wf-current-card">
      <span class="result-ref">${isUpdate ? escapeHtml(req.targetCardRef) : "NEW"}</span>
      <strong>${escapeHtml(isUpdate ? (target ? target.title : req.targetCardRef) : (req.title || "New card"))}</strong>
      <small>${escapeHtml(req.hierarchyPathLabel || req.baseHierarchyPath || "")}${isUpdate && target ? ` · Version ${target.version || 1}` : ""}</small>
    </div>
    <div class="wf-request-meta">
      <span><small>Request</small><strong>${escapeHtml(req.id)}</strong></span>
      <span><small>Submitted by</small><strong>${escapeHtml(req.submitter || "")}</strong></span>
      <span><small>Submitted</small><strong>${escapeHtml(wfDisplayTime(req.submittedAt))}</strong></span>
      ${req.sourceTitle ? `<span><small>Source</small><strong>${escapeHtml(req.sourceTitle)}</strong></span>` : ""}
      <span><small>Sector</small><strong>${escapeHtml(sectorName(sector))}</strong></span>
    </div>`;

  // Changed sections review
  let sectionsHtml = "";
  if (isUpdate && target) {
    sectionsHtml = renderUpdateReviewSections(req, target);
  } else {
    sectionsHtml = renderNewCardReview(req);
  }

  // New topic resolution / hierarchy awareness
  let topicResolutionHtml = "";
  if (req.suggestedTopic) {
    topicResolutionHtml = renderNewTopicResolution(req, sector);
  }

  const actionsHtml = renderRequestActions(req);

  host.innerHTML = `
    <div class="page-heading inline-page-heading">
      <div><span class="eyebrow">Manager workspace</span><h1>Review ${escapeHtml(req.id)}</h1><p>Inspect the request, resolve hierarchy, then create a Manager Draft or reject with a reason.</p></div>
      <div class="action-row">${backBtn}</div>
    </div>
    <div class="form-layout">
      <div class="surface form-surface">
        ${contextHtml}
        ${req.hierarchyNotice ? `<div class="tree-warning" role="status"><strong>Hierarchy location changed since submission</strong><p>Submitted: ${escapeHtml(req.hierarchyPathLabel || req.baseHierarchyPath || "")}</p><p>Current destination: ${escapeHtml(HierarchyManager.pathFor(req))}</p><small>The submitted proposal remains unchanged. Review this destination before creating a Manager draft.</small></div>` : ""}
        ${topicResolutionHtml}
        ${sectionsHtml}
        <div class="action-row"><button class="button" type="button" data-wf-preview-request>Preview full proposed card</button></div>
        ${req.attachments && req.attachments.length ? `<h2>Attachments</h2>${req.attachments.map((a) => `<div class="file-row"><span class="file-icon">${escapeHtml(a.extension.toUpperCase())}</span><span><strong>${escapeHtml(a.name)}</strong><small>${formatFileSize(a.size)} · ${escapeHtml(a.label || "Supporting")}</small></span></div>`).join("")}` : ""}
        ${req.relatedCards && req.relatedCards.length ? `<h2>Related card suggestions</h2>${req.relatedCards.map((r) => `<div class="wf-related-row"><span class="related-ref">${escapeHtml(r.ref)}</span><span><strong>${escapeHtml(r.title)}</strong>${r.reason ? `<small>${escapeHtml(r.reason)}</small>` : ""}</span></div>`).join("")}` : ""}
        ${req.noteToManager ? `<h2>Note to Manager</h2><p class="wf-hint">${escapeHtml(req.noteToManager)}</p>` : ""}
        <hr>
        ${actionsHtml}
      </div>
      <aside class="surface quiet-aside"><h2>Manager decisions</h2><p>You may reject with a required reason, or create a Manager Draft. You can convert a new-card request to an update of an existing card, change the target card, or combine compatible requests from the list.</p></aside>
    </div>`;

  bindRequestDetail(host, req, sector);
}

function wfMarkUnsaved(draft) {
  const batch = (draft && draft.id && draft.proposedCards) ? draft : wfBatch();
  if (!batch) return;
  batch.saveState = "unsaved";
  const status = $("#createState .wf-save-status");
  if (status) {
    status.className = "wf-save-status is-unsaved";
    status.textContent = "Unsaved changes";
  }
}

function wfSaveBeforeNavigation() {
  const batch = wfBatch();
  if (!batch || wfState.mode === "agent-index") return;
  saveAgentDraftRecord(batch);
}

function sectorName(id) {
  const node = hierarchy.children.find((c) => c.id === id);
  return node ? node.name : id || "-";
}

function renderUpdateReviewSections(req, target) {
  const changeKeys = req.sectionChanges && Object.keys(req.sectionChanges).length ? Object.keys(req.sectionChanges) : ["summary"];
  const out = [`<h2>Changed sections (Current Approved vs Proposed)</h2>`];
  changeKeys.forEach((key) => {
    const change = req.sectionChanges ? req.sectionChanges[key] : null;
    const action = change ? change.action : "MODIFY";
    const proposed = change ? change.proposed : null;
    let currentHtml = `<span class="wf-na">No current ${kLabel(key)} available.</span>`;
    let proposedHtml = `<span class="wf-na">No proposal supplied.</span>`;
    if (key === "summary") {
      currentHtml = `<span>${escapeHtml(target.summary)}</span>`;
      proposedHtml = `<span>${escapeHtml(req.summary || (change && change.proposed) || "")}</span>`;
    } else if (key === "table") {
      const cur = wfSectionTables(target.sections || {});
      if (cur.length) currentHtml = cur.map((table) => `<span>${escapeHtml(table.title)} · ${table.columns.length} columns · ${table.rows.length} rows</span>`).join("<br>");
      const prop = change && change.proposed ? change.proposed : (req.tables || (req.table ? [req.table] : []));
      if (prop.length) proposedHtml = prop.map((table) => `<span>${escapeHtml(table.title || "Proposed table")} · ${(table.columns || []).length} columns · ${(table.rows || []).length} rows</span>`).join("<br>");
    } else if (key === "flow") {
      const cur = wfSectionFlows(target.sections || {});
      if (cur.length) currentHtml = cur.map((flow) => `<span>${escapeHtml(flow.title)} · ${(flow.path || []).length} nodes</span>`).join("<br>");
      const prop = change && change.proposed ? change.proposed : (req.flows || (req.flow ? [req.flow] : []));
      if (prop.length) proposedHtml = prop.map((flow) => `<span>${escapeHtml(flow.title || "Proposed flow")} · ${(flow.nodes || []).length} nodes</span>`).join("<br>");
    } else if (key === "attachments") {
      const cur = (target.sections.attachments || []).length;
      currentHtml = `<span>${cur} current attachment${cur === 1 ? "" : "s"}</span>`;
      proposedHtml = `<span>${(req.attachments || []).length} proposed file${(req.attachments || []).length === 1 ? "" : "s"}</span>`;
} else if (key === "related") {
      const cur = (target.sections.related || []).length;
      proposedHtml = `<span>${(req.relatedCards || []).length} related-card suggestion${(req.relatedCards || []).length === 1 ? "" : "s"}</span>`;
      currentHtml = `<span>${cur} current related card${cur === 1 ? "" : "s"}</span>`;
    } else if (key === "source") {
      currentHtml = `<span>${escapeHtml((target && target.sourceTitle) || "No current source recorded")}</span>`;
      proposedHtml = `<span>${escapeHtml((change && change.proposed) || "-")}</span>`;
    } else {
      proposedHtml = `<span>${escapeHtml(change && change.proposed ? (typeof change.proposed === "string" ? change.proposed : JSON.stringify(change.proposed)) : "Proposed change")}</span>`;
    }
out.push(`
      <div class="wf-change-card">
        <div class="wf-change-head"><span class="wf-change-kind">${escapeHtml(kLabel(key))}</span><span class="wf-action-tag">${actionLabel(action)}</span></div>
        <div class="wf-change-diff">
          <div class="wf-diff-side"><span class="wf-diff-src">Current approved</span><div class="wf-diff-body">${currentHtml}</div></div>
          <span class="wf-diff-arrow" aria-hidden="true">→</span>
          <div class="wf-diff-side is-proposed"><span class="wf-diff-src">Proposed</span><div class="wf-diff-body">${proposedHtml}</div></div>
        </div>
      </div>`);
  });
  return out.join("");
}

function renderNewCardReview(req) {
  const sim = similarCardsByTokens({ title: req.title, keywords: req.keywords, hierarchyPathLabel: req.hierarchyPathLabel });
const existingTopics = req.hierarchyPath && req.hierarchyPath.length
    ? wfTopicChildren(req.hierarchyPath[req.hierarchyPath.length - 1].id)
    : [];
  const curChildren = existingTopics.length ? `<p class="wf-hint">Current children under selected parent:</p><div class="wf-match-row"><span>${existingTopics.map((t) => escapeHtml(t.name)).join(" · ")}</span></div>` : "";
  const possibleTopics = req.title ? `<div class="wf-match-box"><strong>POSSIBLE EXISTING TOPICS</strong>${similarTopicMatches(req.title).slice(0, 4).map((m) => `<div class="wf-match-row"><span><strong>${escapeHtml(m.name)}</strong><small>${escapeHtml(m.path)}</small></span><span>Shared: ${m.shared.map(escapeHtml).join(", ")}</span></div>`).join("") || `<span class="wf-na">None strongly matched.</span>`}</div>` : "";
  const possibleCards = sim.length ? `<div class="wf-match-box"><strong>POSSIBLE EXISTING KNOWLEDGE CARDS</strong>${sim.map(({ card, shared }) => `<div class="wf-match-row"><span><strong>${escapeHtml(card.ref)} · ${escapeHtml(card.title)}</strong><small>${escapeHtml(card.path)}</small></span>${shared.length ? `<span>Shared keywords: ${shared.map(escapeHtml).join(", ")}</span>` : ""}</div>`).join("")}</div>` : "";
  const sharedKw = req.keywords.length ? `<p class="wf-hint">Suggested keywords: ${req.keywords.map(escapeHtml).join(", ")}</p>` : "";

  return `
    <h2>PROPOSED CARD</h2>
    <div class="wf-current-card"><strong>${escapeHtml(req.title || "Untitled")}</strong><small>${escapeHtml(req.summary || "")}</small></div>
    <h2>PROPOSED HIERARCHY</h2>
    <p class="wf-path">${escapeHtml(req.hierarchyPathLabel || "")}</p>
    ${curChildren}
    ${possibleTopics}
    ${possibleCards}
    ${sharedKw}
    ${(req.tables || req.flows || req.table || req.flow) ? `<h2>Proposed structured content</h2>${(req.tables || (req.table ? [req.table] : [])).map((table) => `<div class="review-line"><strong>Table: ${escapeHtml(table.title)}</strong><small>${(table.columns || []).length} columns · ${(table.rows || []).length} rows</small></div>`).join("")}${(req.flows || (req.flow ? [req.flow] : [])).map((flow) => `<div class="review-line"><strong>Flow: ${escapeHtml(flow.title)}</strong><small>${(flow.nodes || []).length} nodes · ${(flow.nodes || []).filter((node) => node.type === "decision").length} decisions</small></div>`).join("")}` : ""}
    ${(req.textSections || []).map((s) => `<div class="review-line"><strong>${escapeHtml(s.heading)}</strong><span>${escapeHtml(s.content || "-")}</span></div>`).join("")}
  `;
}

function renderNewTopicResolution(req, sector) {
  const resolution = wfManagerState.newTopicResolution || {};
  const opts = ["use-existing", "create-proposed", "edit-name", "choose-location"].map((v) => `<option value="${v}" ${resolution.action === v ? "selected" : ""}>${{ "use-existing": "Use existing topic", "create-proposed": "Create proposed new topic", "edit-name": "Edit proposed name/path", "choose-location": "Choose another existing location" }[v]}</option>`).join("");
  const levelTag = req.suggestedTopic.suggestedLevel ? ` <span class="wf-level-chip">${escapeHtml(wfLevelLabel(req.suggestedTopic.suggestedLevel))}</span>` : "";
  const dupWarn = req.suggestedTopic.duplicateWarning ? `<small class="wf-dup-note">Duplicate name already exists at: ${escapeHtml(req.suggestedTopic.duplicateWarning.path)}</small>` : "";
  return `
    <h2>NEW HIERARCHY TOPIC SUGGESTED</h2>
    <div class="wf-match-box">
      <strong>${escapeHtml(req.suggestedTopic.proposedName)}${levelTag}</strong>
      <small>Parent: ${escapeHtml(req.suggestedTopic.parentNodeId || "root")}${req.suggestedTopic.subTopic ? ` · sub-topic: ${escapeHtml(req.suggestedTopic.subTopic.proposedName)}` : ""}${req.suggestedTopic.reason ? ` · ${escapeHtml(req.suggestedTopic.reason)}` : ""}</small>
      ${dupWarn}
      <label>Resolution<select data-wf-new-topic-resolve>${opts}</select></label>
      <label>Resolution detail<input data-wf-new-topic-detail value="${escapeHtml(resolution.detail || "")}" placeholder="e.g. use KH-0184 / create topic / edit name"></label>
      <p class="wf-hint">For Stage 1, choosing “Create proposed new topic” stores a MANAGER-DRAFT hierarchy proposal. The published Agent-visible Tree is not mutated until the later publish workflow.</p>
    </div>`;
}

function renderRequestActions(req) {
  if (req.status === "REJECTED") {
    return `<div class="wf-match-box"><strong>Rejected</strong><span>Reason: ${escapeHtml(req.rejectionReason || "-")}</span><small>Rejected ${escapeHtml(wfDisplayTime(req.rejectedAt || ""))} by ${escapeHtml(req.rejectedBy || "")}</small></div>`;
  }
  if (req.status === "DRAFT_CREATED") {
    return `<div class="wf-match-box"><strong>Draft created</strong><span>This request was converted into a Manager Draft. It is immutable and auditable.</span>${req.linkedDraftId ? `<small>Linked Manager Draft: ${escapeHtml(req.linkedDraftId)}</small>` : ""}</div>`;
  }
  const convert = req.type === "NEW_CARD" ? `<button class="button" type="button" data-wf-convert-new>Convert to update of existing card</button>` : `<button class="button" type="button" data-wf-change-target>Change target card</button>`;
  return `
    <div class="action-row" style="justify-content:flex-start">
      ${convert}
      <button class="button" type="button" data-wf-reject-req>Reject with reason</button>
      <button class="button button-primary" type="button" data-wf-create-manager-draft>Create Draft &amp; Open Editor</button>
    </div>`;
}

function bindRequestDetail(host, req, sector) {
  $$("[data-wf-back-to-list]", host).forEach((b) => b.addEventListener("click", () => { wfManagerState.openRequestId = null; renderManagerRequests(); }));
  $$("[data-wf-new-topic-resolve]", host).forEach((s) => s.addEventListener("change", () => {
    if (!wfManagerState.newTopicResolution) wfManagerState.newTopicResolution = {};
    wfManagerState.newTopicResolution.action = s.value;
  }));
  $$("[data-wf-new-topic-detail]", host).forEach((s) => s.addEventListener("input", () => {
    if (!wfManagerState.newTopicResolution) wfManagerState.newTopicResolution = {};
    wfManagerState.newTopicResolution.detail = s.value;
  }));
  $$("[data-wf-reject-req]", host).forEach((b) => b.addEventListener("click", () => openRejectModal(req.id)));
  $$("[data-wf-preview-request]", host).forEach((b) => b.addEventListener("click", () => {
    const card = requestCardPreviewShape(req);
    openKnowledgePreview(card, { eyebrow: "PROPOSED CARD", label: req.id + " · " + (req.title || "Untitled") });
  }));
  $$("[data-wf-change-target]", host).forEach((b) => b.addEventListener("click", () => {
    openWfPickModal((card) => {
      const prev = req.targetCardRef;
      req.targetResolvedTo = card.ref;
      req.targetResolution = { previousTarget: prev, newTarget: card.ref, manager: CURRENT_MANAGER, timestamp: wfNow() };
      req.targetCardRef = card.ref;
      req.baseVersion = card.version || 1;
      req.baseHierarchyPath = card.path;
      RequestRepository.update(req);
      wfAudit("REQUEST_TARGET_CHANGED", { actor: CURRENT_MANAGER, requestId: req.id, cardRef: card.ref, metadata: { previousTarget: prev } });
      showToast(`Target changed to ${card.ref}`);
      renderRequestDetail(host, req, sector);
    });
  }));
  $$("[data-wf-convert-new]", host).forEach((b) => b.addEventListener("click", () => {
    openWfPickModal((card) => {
      const originalType = req.type;
      req.converted = { originalType, toRef: card.ref };
      req.targetCardRef = card.ref;
      req.baseVersion = card.version || 1;
      req.baseHierarchyPath = card.path;
      req.type = "UPDATE_CARD";
      req.sectionChanges = req.sectionChanges || { summary: { action: "MODIFY", proposed: req.title } };
      RequestRepository.update(req);
      wfAudit("REQUEST_CONVERTED_TO_UPDATE", { actor: CURRENT_MANAGER, requestId: req.id, cardRef: card.ref, metadata: { originalType } });
      showToast(`Converted to update of ${card.ref}`);
      renderManagerRequests();
    });
  }));
  $$("[data-wf-create-manager-draft]", host).forEach((b) => b.addEventListener("click", () => createManagerDraftFromRequest(req)));
}

function openRejectModal(requestId) {
  const req = RequestRepository.findById(requestId);
  if (!req) return;
  wfRejectRequestId = requestId;
  $("#rejectModal").hidden = false;
  $("#rejectReason").value = "";
  $("#rejectReason").focus();
}

let wfRejectRequestId = null;
function confirmReject() {
  if (!wfRejectRequestId) return;
  const req = RequestRepository.findById(wfRejectRequestId);
  const reason = $("#rejectReason").value.trim();
  if (!reason) { showToast("A rejection reason is required"); return; }
  req.status = "REJECTED";
  req.rejectedBy = CURRENT_MANAGER;
  req.rejectedAt = wfNow();
  req.rejectionReason = reason;
  RequestRepository.update(req);
  wfAudit("REQUEST_REJECTED", { actor: CURRENT_MANAGER, requestId: req.id, cardRef: req.targetCardRef, sector: requestSector(req), hierarchyPath: req.hierarchyPathLabel || req.baseHierarchyPath, metadata: { reason } });
$("#rejectModal").hidden = true;
  wfRejectRequestId = null;
  updatePendingHeader();
  wfManagerState.openRequestId = req.id;
  showToast("Request rejected; the reason remains in history");
  renderManagerRequests();
}

// ---- Combine ----

function createCombinedDraft(requests) {
  const reqs = requests.slice();
  if (!reqs.length || reqs.some((r) => !HierarchyManager.validRequest(r)) || new Set(reqs.map((r) => HierarchyManager.pathFor(r))).size !== 1) {
    showToast("Resolve each request to the same valid location before combining.");
    return;
  }
  // Determine common target
  const isUpdate = reqs[0].type === "UPDATE_CARD";
  const targetRef = isUpdate ? reqs[0].targetCardRef : null;
  const target = targetRef ? cards.find((c) => c.ref === targetRef) : null;

  const managerDraft = {
    id: nextWorkflowId("MD"),
    status: "MANAGER_DRAFT",
    type: isUpdate ? "UPDATE_CARD" : "NEW_CARD",
    targetCardRef: isUpdate ? targetRef : "",
    baseVersion: isUpdate ? target.version : 0,
    baseHierarchyPath: isUpdate ? target.path : reqs[0].hierarchyPathLabel,
    resolvedHierarchyPath: HierarchyManager.pathFor(reqs[0]),
    sourceRequestIds: reqs.map((r) => r.id),
    proposedTitle: isUpdate ? target.title : reqs[0].title,
    proposedSummary: isUpdate ? target.summary : reqs[0].summary,
    sourceSections: reqs.reduce((acc, r) => {
      const key = `${r.id}`;
      acc[key] = {
        title: r.type === "UPDATE_CARD" ? (target ? target.title : r.targetCardRef) : r.title,
        summary: r.summary,
        tables: r.tables || (r.table ? [r.table] : []),
        flows: r.flows || (r.flow ? [r.flow] : []),
        table: r.table,
        flow: r.flow,
        attachments: r.attachments,
        sectionChanges: r.sectionChanges,
        sourceTitle: r.sourceTitle,
        sourceFiles: r.sourceFiles,
      };
      return acc;
    }, {}),
    conflicts: findCombinedConflicts(reqs),
    noteToManager: reqs.map((r) => r.noteToManager).filter(Boolean).join(" "),
    effectiveDate: reqs[0].effectiveDate || "immediate",
    effectiveDateValue: reqs[0].effectiveDateValue || "",
    createdBy: CURRENT_MANAGER,
    createdAt: wfNow(),
    updatedAt: wfNow(),
  };
  ManagerDraftRepository.insert(managerDraft);
  reqs.forEach((r) => {
    r.status = "DRAFT_CREATED";
    r.linkedDraftId = managerDraft.id;
    RequestRepository.update(r);
  });
wfAudit("REQUESTS_COMBINED", { actor: CURRENT_MANAGER, draftId: managerDraft.id, metadata: { sourceRequestIds: reqs.map((r) => r.id) } });
  wfAudit("MANAGER_DRAFT_CREATED", { actor: CURRENT_MANAGER, draftId: managerDraft.id, cardRef: targetRef || "", sector: wfSectorFromPathLabel(managerDraft.resolvedHierarchyPath), hierarchyPath: managerDraft.resolvedHierarchyPath, metadata: { sourceRequestIds: reqs.map((r) => r.id), combined: true } });
  wfManagerState.selected.clear();
  updatePendingHeader();
  openManagerDraftEditor(managerDraft.id);
}

function findCombinedConflicts(reqs) {
  const conflicts = [];
  const sectionMap = {};
  reqs.forEach((r) => {
    (r.sectionChanges && Object.keys(r.sectionChanges) || []).forEach((key) => {
      if (!sectionMap[key]) sectionMap[key] = [];
      sectionMap[key].push({ requestId: r.id, action: r.sectionChanges[key].action });
    });
  });
  Object.entries(sectionMap).forEach(([key, entries]) => {
    const actions = new Set(entries.map((e) => e.action));
    if (entries.length > 1) conflicts.push({ sectionKey: key, entries, note: "Multiple proposals for this section" });
  });
  return conflicts;
}

// ---- Manager Draft handoff ----

function createManagerDraftFromRequest(req) {
  if (!HierarchyManager.validRequest(req)) {
    showToast("This request has an invalid location. Resolve its hierarchy before creating a draft.");
    return;
  }
  const isUpdate = req.type === "UPDATE_CARD";
  const target = isUpdate ? cards.find((c) => c.ref === req.targetCardRef) : null;
  const resolution = wfManagerState.newTopicResolution || { action: "", detail: "" };

  const managerDraft = {
    id: nextWorkflowId("MD"),
    status: "MANAGER_DRAFT",
    type: req.type,
    targetCardRef: req.targetCardRef || "",
    baseVersion: req.baseVersion || (target ? target.version : 0),
    baseHierarchyPath: req.baseHierarchyPath || (target ? target.path : ""),
    resolvedHierarchyPath: HierarchyManager.pathFor(req),
    sourceRequestIds: [req.id],
    proposedTitle: isUpdate ? (target ? target.title : "") : req.title,
    proposedSummary: isUpdate ? (target ? target.summary : "") : req.summary,
    proposedHierarchyChange: {
      suggestedTopic: req.suggestedTopic || null,
      resolutionAction: resolution.action || "",
      resolutionDetail: resolution.detail || "",
      resolvedPath: HierarchyManager.pathFor(req),
    },
    sourceSections: {
      [req.id]: {
        title: isUpdate ? (target ? target.title : req.targetCardRef) : req.title,
        summary: req.summary,
        tables: req.tables || (req.table ? [req.table] : []),
        flows: req.flows || (req.flow ? [req.flow] : []),
        table: req.table,
        flow: req.flow,
        attachments: req.attachments,
        relatedCards: req.relatedCards,
        textSections: req.textSections,
        sectionChanges: req.sectionChanges,
        sourceTitle: req.sourceTitle,
        sourceFiles: req.sourceFiles,
        keywords: req.keywords,
      },
    },
    conflicts: [],
    noteToManager: req.noteToManager || "",
    effectiveDate: req.effectiveDate || "immediate",
    effectiveDateValue: req.effectiveDateValue || "",
    createdBy: CURRENT_MANAGER,
    createdAt: wfNow(),
    updatedAt: wfNow(),
  };
  ManagerDraftRepository.insert(managerDraft);

  req.status = "DRAFT_CREATED";
  req.linkedDraftId = managerDraft.id;
  RequestRepository.update(req);
  wfAudit("MANAGER_DRAFT_CREATED", { actor: CURRENT_MANAGER, draftId: managerDraft.id, cardRef: req.targetCardRef, sector: requestSector(req), hierarchyPath: managerDraft.resolvedHierarchyPath, metadata: { sourceRequestIds: [req.id] } });

  if (req.parentRequestId) {
wfAudit("REQUEST_RESUBMITTED_COMPLETED", { actor: CURRENT_MANAGER, requestId: req.id, metadatameta: { parentRequestId: req.parentRequestId } });
  }
  updatePendingHeader();
  openManagerDraftEditor(managerDraft.id);
}

function openManagerDraftEditor(draftId) {
  const draft = ManagerDraftRepository.findById(draftId);
  if (!draft) return;
  setWorkspace("manager");
  currentOpenManagerDraft = draftId;
  activateView("editor");
  renderManagerDraftEditor();
}

let currentOpenManagerDraft = null;

function renderManagerDraftEditor() {
  if (!managerOnly()) return;
  const host = $("#editorPanel");
  if (!host) return;
  const draft = currentOpenManagerDraft ? ManagerDraftRepository.findById(currentOpenManagerDraft) : ManagerDraftRepository.loadAll()[ManagerDraftRepository.loadAll().length - 1];
  if (!draft) { host.innerHTML = `<div class="page-heading"><h1>Manager Card Editor</h1><p>No Manager Draft is open.</p></div>`; return; }

  const isUpdate = draft.type === "UPDATE_CARD";
  const target = isUpdate ? cards.find((c) => c.ref === draft.targetCardRef) : null;
  const sourceIds = draft.sourceRequestIds || [];
  const sourcesHtml = sourceIds.map((id) => `<span class="type-label">${escapeHtml(id)}</span>`).join(" ");
  const conflictsHtml = draft.conflicts && draft.conflicts.length ? draft.conflicts.map((c) => `<div class="wf-match-box"><strong>${escapeHtml(kLabel(c.sectionKey))} · Multiple proposals for this section</strong>${c.entries.map((e) => `<div class="wf-match-row"><span>${escapeHtml(e.requestId)} · ${actionLabel(e.action)}</span></div>`).join("")}<small>The full conflict-resolution UI is implemented in a later Manager Editor stage.</small></div>`).join("") : "";

  host.innerHTML = `
    <div class="page-heading inline-page-heading">
      <div><span class="eyebrow">${isUpdate ? `Update ${escapeHtml(draft.targetCardRef || "")}` : "New card"}</span><h1>Manager Card Editor</h1><p>Current approved content remains unchanged until this proposed version is published. Full authoring arrives in the next stage.</p></div>
      <div class="action-row"><button class="button" type="button" data-wf-editor-back>Back to requests</button><button class="button button-primary" type="button" data-wf-editor-note disabled title="Publishing is a later stage">Approve &amp; publish (later stage)</button></div>
    </div>
    <div class="wf-current-card">
      <span class="result-ref">${escapeHtml(draft.id)}</span>
      <strong>${escapeHtml(draft.proposedTitle || "Untitled")}</strong>
      <small>Source requests: ${sourcesHtml}</small>
      <small>${escapeHtml(draft.resolvedHierarchyPath || "")}</small>
    </div>
    <div class="editor-grid">
      <div class="surface editor-main">
        <div class="review-line"><strong>Draft ID</strong><span>${escapeHtml(draft.id)}</span></div>
        <div class="review-line"><strong>Source Request IDs</strong><span>${sourceIds.join(", ") || "-"}</span></div>
        <div class="review-line"><strong>Target / proposed hierarchy</strong><span>${escapeHtml(draft.resolvedHierarchyPath || "")}</span></div>
        <div class="review-line"><strong>Type</strong><span>${isUpdate ? `Update of ${escapeHtml(draft.targetCardRef)} (Version ${draft.baseVersion || 1})` : "New card (no KH reference yet)"}</span></div>
        <label>Title<input value="${escapeHtml(draft.proposedTitle || "")}" disabled></label>
        <label>Summary<textarea rows="3" disabled>${escapeHtml(draft.proposedSummary || "")}</textarea></label>
        ${draft.proposedHierarchyChange && draft.proposedHierarchyChange.suggestedTopic ? `<div class="wf-match-box"><strong>Hierarchy proposal</strong><small>Suggested topic: ${escapeHtml(draft.proposedHierarchyChange.suggestedTopic.proposedName)} · Resolution: ${escapeHtml(draft.proposedHierarchyChange.resolutionAction || "-")}</small>${draft.proposedHierarchyChange.resolutionDetail ? `<small>${escapeHtml(draft.proposedHierarchyChange.resolutionDetail)}</small>` : ""}</div>` : ""}
        ${draft.noteToManager ? `<div class="review-line"><strong>Agent note / source context</strong><span>${escapeHtml(draft.noteToManager)}</span></div>` : ""}
        ${conflictsHtml}
        ${(() => { try { const batch = (typeof wfState!=="undefined" && wfState && wfState.draft && wfState.draft.id===draft.id) ? wfState.draft : null; if (!batch || !batch.proposedCards) return ""; const analyses = batch.proposedCards.map((pc,i)=>pc.aiAnalysis?({i,pc,an:pc.aiAnalysis}):null).filter(Boolean); if (!analyses.length) return ""; return analyses.map(a=>`<div class="wf-match-box"><strong>AI analysis (file-based)</strong><small><strong>Card ${a.i+1}</strong>: ${escapeHtml(a.an.suggestedFormat||"")}</small>${(a.an.similar||[]).slice(0,2).map(s=>`<small>Similar: ${escapeHtml(s.ref||"")} — ${escapeHtml(s.title||"")} (score ${s.score})</small>`).join("")}${(a.an.plan||[]).map(p=>`<small>• ${escapeHtml(p)}</small>`).join("")}</div>`).join(""); } catch(e){ return ""; } })()}
        ${atLeastOneSource(draft) ? `<h2>Source proposals</h2>${renderSourceProposals(draft)}` : ""}
        <div class="action-row" style="flex-wrap:wrap;gap:8px"><button class="button" type="button" id="runLocalAiAnalysisBtn" title="Download a small AI model in your browser (once) then analyze uploaded text files">Run Local AI analysis (browser)</button><button class="button" type="button" data-wf-editor-save-draft>Save draft</button></div>
      </div>
      <aside class="surface review-panel">
        <span class="eyebrow">Live agent preview</span>
        <div class="mini-card"><small>${escapeHtml(draft.resolvedHierarchyPath || "")}</small><strong>${escapeHtml(draft.proposedTitle || "")}</strong><p>${escapeHtml(draft.proposedSummary || "")}</p><footer>${isUpdate ? escapeHtml(draft.targetCardRef) : ""} · Proposed</footer></div>
        <hr><h2>Proposed sections</h2>
        <ul><li>Text: ${Object.values(draft.sourceSections || {}).reduce((n, s) => n + (s.textSections ? s.textSections.length : 0), 0)} section(s)</li><li>Table: ${Object.values(draft.sourceSections || {}).some((s) => s.table) ? "proposed" : "none"}</li><li>Flow: ${Object.values(draft.sourceSections || {}).some((s) => s.flow) ? "proposed" : "none"}</li><li>Attachments: ${Object.values(draft.sourceSections || {}).reduce((n, s) => n + (s.attachments ? s.attachments.length : 0), 0)} file(s)</li></ul>
      </aside>
    </div>`;
  bindWfHeader(host);
  $$("[data-wf-editor-back]", host).forEach((b) => b.addEventListener("click", () => { wfManagerState.openRequestId = null; activateView("requests"); renderManagerRequests(); }));
  $$("[data-wf-editor-save-draft]", host).forEach((b) => b.addEventListener("click", () => { draft.updatedAt = wfNow(); ManagerDraftRepository.update(draft); showToast(`Manager Draft ${draft.id} saved`); }));
  const aiBtn = host.querySelector("#runLocalAiAnalysisBtn");
  if (aiBtn) aiBtn.addEventListener("click", async () => {
    try {
      aiBtn.disabled = true; aiBtn.textContent = "Loading AI model...";
      const batch = (typeof wfState!=="undefined" && wfState && wfState.draft) ? wfState.draft : null;
      if (!batch || !batch.proposedCards || !batch.proposedCards.length) { showToast("No active workflow draft in memory. Start from Manager → New card, upload .txt/.md/.csv files, then use this button in the editor."); aiBtn.disabled=false; aiBtn.textContent="Run Local AI analysis (browser)"; return; }
      let count = 0;
      for (const pc of batch.proposedCards) {
        // find text content from evidence files
        const evIds = pc.evidenceFileIds || [];
        for (const fid of evIds) {
          const ef = (batch.evidenceFiles||[]).find(f=>f.id===fid);
          if (ef && ef.textContent && ef.textContent.trim()) {
            const analysis = await analyzeDocTextWithLocalAi(ef.textContent, ef.name);
            pc.aiAnalysis = analysis;
            count++;
            break; // one analysis per card is enough
          }
        }
      }
      if (count === 0) showToast("No text content found in uploaded files. Add .txt/.md/.csv files to analyze.");
      else showToast("Local AI analysis done for " + count + " card(s).");
      renderManagerDraftEditor();
    } catch(e) {
      console.error(e);
      showToast("Local AI failed: " + (e && e.message ? e.message : e));
      aiBtn.disabled = false; aiBtn.textContent = "Run Local AI analysis (browser)";
    }
  });
}

function atLeastOneSource(draft) {
  return Object.values(draft.sourceSections || {}).some((s) => (s.table || s.flow || s.attachments || s.relatedCards || s.textSections));
}

function renderSourceProposals(draft) {
  return Object.entries(draft.sourceSections || {}).map(([reqId, s]) => {
    const parts = [];
    if (s.textSections && s.textSections.length) parts.push(`${s.textSections.length} text section(s)`);
    if (s.table) parts.push(`Table: ${escapeHtml(s.table.title || "proposed")}`);
    if (s.flow) parts.push(`Flow: ${escapeHtml(s.flow.title || "proposed")}`);
    if (s.attachments && s.attachments.length) parts.push(`${s.attachments.length} file(s)`);
    if (s.relatedCards && s.relatedCards.length) parts.push(`${s.relatedCards.length} related-card suggestion(s)`);
    if (s.sourceTitle) parts.push(`Source: ${escapeHtml(s.sourceTitle)}`);
    return `<div class="wf-source-block"><strong>${escapeHtml(reqId)}</strong><span>${parts.join(" · ") || "No structured proposal"}</span></div>`;
  }).join("");
}

function actionLabel(action) {
  const map = { MODIFY: "Modify", REPLACE: "Replace", ADD: "Add", SUGGEST_REMOVAL: "Suggest removal" };
  return map[action] || action;
}

// ---- Confirm modal ----

function showWfConfirm(body, onOk) {
  $("#wfConfirmBody").innerHTML = body;
  const ok = $("#wfConfirmOk");
  ok.onclick = () => { ok.onclick = null; $("#wfConfirmModal").hidden = true; onOk(); };
  $("#wfConfirmModal").hidden = false;
}

function renderWFAll() {
  $$("[data-close-wfconfirm]").forEach((b) => b.addEventListener("click", () => { $("#wfConfirmModal").hidden = true; $("#wfConfirmOk").onclick = null; }));
  $$("[data-close-wfpick]").forEach((b) => b.addEventListener("click", () => { $("#wfPickModal").hidden = true; }));
  const wfPickSearch = $("#wfPickSearch");
  wfPickSearch.addEventListener("input", () => renderWfPickResults(wfPickSearch.value));
  wfPickSearch.addEventListener("keydown", (event) => { if (event.key === "Enter") event.preventDefault(); });
}

// Visual Agent Flow proposal built on a stable node/edge model:
// nodes[] = { id, type: step|decision, title, detail }
// edges[] = { id, sourceNodeId, targetNodeId, label }
// Yes/No are editable edge labels on a decision. The published-card viewer remains unchanged.
function createDefaultFlow() {
  const first = { id: workflowUuid(), type: "step", title: "Request received", detail: "" };
  return { title: "Proposed process flow", nodes: [first], edges: [] };
}

function flowOutgoing(flow, nodeId) {
  return flow.edges.filter((edge) => edge.sourceNodeId === nodeId);
}

const FLOW_NODE_W = 164; // base column pitch (nodes can grow wider via auto-size)
const FLOW_NODE_H = 62;
const FLOW_GAP_X = 66;
const FLOW_GAP_Y = 18;

// Deterministic layered DAG layout recomputed from the current nodes/edges only.
// Same input always yields the same geometry (no accumulated offsets). Manual
// drags are stored per node as `node.manual = {x, y}` and added on top.
function computeFlowLayout(flow) {
  const lvl = {};
  flow.nodes.forEach((n) => { lvl[n.id] = 0; });
  let changed = true;
  while (changed) {
    changed = false;
    flow.edges.forEach((e) => {
      if (lvl[e.sourceNodeId] === undefined || lvl[e.targetNodeId] === undefined) return;
      if (lvl[e.sourceNodeId] + 1 > lvl[e.targetNodeId]) { lvl[e.targetNodeId] = lvl[e.sourceNodeId] + 1; changed = true; }
    });
  }
  const nodeByLevel = [];
  flow.nodes.forEach((n) => { const L = lvl[n.id]; nodeByLevel[L] = nodeByLevel[L] || []; nodeByLevel[L].push(n); });
  const maxPerLevel = Math.max(1, ...(nodeByLevel.map((l) => (l || []).length)));
  const positions = {};
  const meta = {};
  nodeByLevel.forEach((level, L) => {
    const offset = (maxPerLevel - level.length) / 2;
    level.forEach((n, idx) => {
      positions[n.id] = { x: L * (FLOW_NODE_W + FLOW_GAP_X), y: (idx + offset) * (FLOW_NODE_H + FLOW_GAP_Y) };
      meta[n.id] = { level: L, index: idx };
    });
  });
  const width = nodeByLevel.length * (FLOW_NODE_W + FLOW_GAP_X) + FLOW_GAP_X;
  const height = maxPerLevel * (FLOW_NODE_H + FLOW_GAP_Y) + FLOW_GAP_Y;
  return { positions, meta, width, height };
}

function flowNodeOffsets(flow, positions) {
  const out = {};
  flow.nodes.forEach((n) => {
    const p = positions[n.id] || { x: 0, y: 0 };
    const m = (n.manual && typeof n.manual.x === "number") ? n.manual : { x: 0, y: 0 };
    out[n.id] = { x: p.x + m.x, y: p.y + m.y };
  });
  return out;
}

// Redraw the SVG connectors and label pills from the currently RENDERED node
// boxes (so lines track manual drags and auto-sized widths automatically).
function bakeFlowGeometry(canvas) {
  const flow = wfState.currentFlowForBake;
  if (!flow || !canvas) return;
  const svg = canvas.querySelector(".wf-flow-svg");
  if (!svg) return;
  const cRect = canvas.getBoundingClientRect();
  const scale = canvas.closest("[data-flow-fs-canvas]") ? (flowZoom || 1) : (wfState.flowModalOpen ? (wfState.flowModalScale || 1) : 1);
  const paths = [...svg.querySelectorAll("[data-flow-edge]")];
  paths.forEach((path, i) => {
    const edge = flow.edges[i];
    if (!edge) { path.setAttribute("d", ""); return; }
    const src = canvas.querySelector(`[data-node-id="${edge.sourceNodeId}"]`);
    const tgt = canvas.querySelector(`[data-node-id="${edge.targetNodeId}"]`);
    if (!src || !tgt) { path.setAttribute("d", ""); return; }
    const s = src.getBoundingClientRect();
    const t = tgt.getBoundingClientRect();
    // Connect from the vertical middle of each node, regardless of its height.
    const sx = (s.right - cRect.left) / scale;
    const sy = (s.top + s.height / 2 - cRect.top) / scale;
    const tx = (t.left - cRect.left) / scale;
    const ty = (t.top + t.height / 2 - cRect.top) / scale;
    const c1 = sx + 22; const c2 = tx - 22;
    path.setAttribute("d", `M${sx} ${sy} C ${c1} ${sy}, ${c2} ${ty}, ${tx} ${ty}`);
  });
  const labels = [...canvas.querySelectorAll("[data-edge-label]")];
  labels.forEach((label) => {
    const idx = Number(label.dataset.edgeLabel);
    const edge = flow.edges[idx];
    if (!edge) return;
    const src = canvas.querySelector(`[data-node-id="${edge.sourceNodeId}"]`);
    const tgt = canvas.querySelector(`[data-node-id="${edge.targetNodeId}"]`);
    if (!src || !tgt) return;
    const s = src.getBoundingClientRect();
    const t = tgt.getBoundingClientRect();
    label.style.left = ((s.right - cRect.left) / scale + (t.left - cRect.left) / scale) / 2 - 24 + "px";
    label.style.top = (((s.top - cRect.top) / scale) + ((t.top - cRect.top) / scale)) / 2 + s.height / (2 * scale) + "px";
  });
  // Keep the SVG sized to the canvas so drags stay visible.
  svg.setAttribute("width", canvas.clientWidth);
  svg.setAttribute("height", canvas.clientHeight);
}

function renderFlowProposal(draft, options) {
  options = options || {};
  const flow = draft.flow || { title: "Proposed process flow", nodes: [], edges: [] };
  const layout = computeFlowLayout(flow);
  // The inline card uses a compact graph. The expanded workspace starts the
  // automatic graph in the vertical middle rather than at its top edge.
  const workspaceOffsetY = options.workspace ? Math.max(48, (1000 - layout.height) / 2) : 0;
  const positions = Object.fromEntries(Object.entries(layout.positions).map(([id, point]) => [id, { x: point.x, y: point.y + workspaceOffsetY }]));
  const { width } = layout;
  const height = options.workspace ? 1000 : layout.height;
  const offsets = flowNodeOffsets(flow, positions);
  const selected = flow.nodes.find((node) => node.id === wfState.flowSelectedNodeId) || flow.nodes[0];
  wfState.flowSelectedNodeId = selected && selected.id;
  wfState.currentFlowForBake = flow;
  wfState.lastFlowBaseOffsets = positions;

  const nodeHtml = flow.nodes.map((node) => {
    const o = offsets[node.id];
    if (!o) return "";
    return `<button class="wf-flow-node${node.type === "decision" ? " is-decision" : ""}${selected && selected.id === node.id ? " is-selected" : ""}" type="button" data-wf-flow-select="${escapeHtml(node.id)}" data-node-id="${escapeHtml(node.id)}" style="left:${o.x}px;top:${o.y}px;"><strong>${escapeHtml(node.title || "Untitled")}</strong>${node.detail ? `<small>${escapeHtml(node.detail)}</small>` : ""}</button>`;
  }).join("");

  // Line paths are redrawn from live node boxes after render (bakeFlowGeometry).
  const lineHtml = flow.edges.map(() => `<path data-flow-edge="" fill="none" stroke="#94a3b8" stroke-width="2"/>`).join("");

  // Editable labels only on DECISION branch edges (Yes/No/extra branches).
  const edgeLabelHtml = flow.edges.map((edge, i) => {
    const isBranch = flow.nodes.find((n) => n.id === edge.sourceNodeId && n.type === "decision");
    if (!isBranch) return "";
    return `<input class="wf-flow-edge-label" type="text" data-edge-label="${i}" data-wf-edge-label="${i}" value="${escapeHtml(edge.label || "")}" aria-label="Branch label" spellcheck="false"/>`;
  }).join("");

  const isDecision = selected && selected.type === "decision";

  return `
    <div class="wf-block-head"><h2>Process Flow</h2><button class="text-button" type="button" data-wf-remove-flow>Remove section</button></div>
    <p class="wf-hint">Select a node, then Add step or Add decision to insert after it without breaking its current path. Drag a node to fine-tune, or <strong>Expand flow</strong> to zoom and pan.</p>
    <label>Flow title<input id="wfFlowTitle" value="${escapeHtml(flow.title)}"></label>
    <div class="wf-flow-viewport"><div class="wf-flow-canvas" data-flow-canvas style="width:${width}px;height:${height}px;">
      <svg class="wf-flow-svg" width="${width}" height="${height}">${lineHtml}</svg>
      ${nodeHtml}${edgeLabelHtml}
    </div></div>
    <div class="wf-flow-tools">
      <button class="button" type="button" data-wf-flow-add-step ${selected ? "" : "disabled"}>+ Add step</button>
      <button class="button" type="button" data-wf-flow-add-decision ${selected ? "" : "disabled"}>+ Add decision</button>
      <button class="button button-quiet" type="button" data-wf-flow-add-branch ${isDecision ? "" : "disabled"}>+ Add branch</button>
      <button class="button button-primary" type="button" data-wf-flow-expand>Expand flow</button>
      <button class="button button-quiet" type="button" data-wf-clear-flow>Clear flow</button>
    </div>
    ${selected ? `<div class="wf-flow-node-editor"><strong>Editing: ${selected.type} · drag on the canvas to move it</strong><label>Title<input id="wfFlowNodeTitle" value="${escapeHtml(selected.title)}"></label><label>Detail<textarea id="wfFlowNodeDetail" rows="2">${escapeHtml(selected.detail || "")}</textarea></label><button class="text-button" type="button" data-wf-remove-flow-node>Remove selected node</button></div>` : ""}`;
}

// Post-render: measure nodes and draw connectors.
function refreshFlowGeometry(host) {
  const canvas = host.querySelector("[data-flow-canvas]");
  if (canvas) bakeFlowGeometry(canvas);
}

// Insert after sourceId while preserving its unlabeled continuation. Branch
// creation opts out so it always adds another labelled child of a Decision.
function appendFlowStep(flow, sourceId, insertIntoPath = true) {
  const source = sourceId && flow.nodes.find((item) => item.id === sourceId);
  // Keep an inserted node on the line the user arranged for its source node.
  const node = { id: workflowUuid(), type: "step", title: "New step", detail: "" };
  if (source && source.manual) node.manual = { ...source.manual };
  flow.nodes.push(node);
  if (sourceId) {
    const continuation = insertIntoPath && flow.edges.find((edge) => edge.sourceNodeId === sourceId && String(edge.label || "").trim() === "");
    if (continuation) {
      continuation.sourceNodeId = node.id;
      flow.edges.push({ id: workflowUuid(), sourceNodeId: sourceId, targetNodeId: node.id, label: "" });
    } else {
      flow.edges.push({ id: workflowUuid(), sourceNodeId: sourceId, targetNodeId: node.id, label: "" });
    }
  }
  wfState.flowSelectedNodeId = node.id;
  return node;
}

// Add Decision: exactly one Decision node + one Yes edge + one No edge.
function addFlowDecision(flow, sourceId) {
  const decision = appendFlowStep(flow, sourceId);
  decision.type = "decision";
  decision.title = "Decision?";
  const yesNode = appendFlowStep(flow, decision.id, false);
  yesNode.title = "Continue";
  const noNode = appendFlowStep(flow, decision.id, false);
  noNode.title = "Return / changes";
  const yesEdge = flow.edges.find((e) => e.sourceNodeId === decision.id && e.targetNodeId === yesNode.id);
  const noEdge = flow.edges.find((e) => e.sourceNodeId === decision.id && e.targetNodeId === noNode.id);
  if (yesEdge) yesEdge.label = "Yes";
  if (noEdge) noEdge.label = "No";
  wfState.flowSelectedNodeId = decision.id;
  return decision;
}

// Add Branch: secondary, only while a Decision is selected; adds exactly one
// additional out-branch (e.g. "Branch 3") which can itself continue.
function addFlowBranch(flow, decisionId) {
  const count = flowOutgoing(flow, decisionId).length;
  const target = appendFlowStep(flow, decisionId, false);
  target.title = `Branch ${count + 1}`;
  const edge = flow.edges.find((e) => e.sourceNodeId === decisionId && e.targetNodeId === target.id);
  if (edge) edge.label = `Branch ${count + 1}`;
  return target;
}

function bindFlowEditor(host, draft, hooks) {
  hooks = hooks || {};
  const refresh = hooks.refresh || (() => refreshActiveStep(host));
  const updateFooter = hooks.updateFooter || (() => refreshBuildFooter(host, draft));
  const flow = hooks.flow || draft.flow;
  if (!flow) return;
  host.querySelector("#wfFlowTitle").addEventListener("input", (event) => { flow.title = event.target.value; wfMarkUnsaved(draft); updateFooter(); refreshFlowGeometry(host); });
  $$('[data-wf-flow-select]', host).forEach((button) => button.addEventListener("click", () => {
    wfState.flowSelectedNodeId = button.dataset.wfFlowSelect;
    refresh();
  }));
  // Edge labels: only decision branches (input small pill commits on Enter/blur).
  $$('[data-wf-edge-label]', host).forEach((input) => {
    const commit = () => {
      const idx = Number(input.dataset.wfEdgeLabel);
      if (flow.edges[idx]) { flow.edges[idx].label = input.value; wfMarkUnsaved(draft); }
    };
    input.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); input.blur(); } });
    input.addEventListener("blur", commit);
    input.addEventListener("input", commit);
  });
  host.querySelector("[data-wf-flow-add-step]").addEventListener("click", () => { appendFlowStep(flow, wfState.flowSelectedNodeId); wfMarkUnsaved(draft); refresh(); });
  host.querySelector("[data-wf-flow-add-decision]").addEventListener("click", () => { addFlowDecision(flow, wfState.flowSelectedNodeId); wfMarkUnsaved(draft); refresh(); });
  host.querySelector("[data-wf-flow-add-branch]").addEventListener("click", () => {
    const decision = flow.nodes.find((n) => n.id === wfState.flowSelectedNodeId && n.type === "decision");
    if (!decision) return;
    addFlowBranch(flow, decision.id);
    wfMarkUnsaved(draft); refresh();
  });
  // Manual node offsets are kept as-is.
  // Expand flow: same popup as the approved card · glass shell, translucent
  // backdrop (the card stays visible behind), flat path + branch pills, zoom.
  // In an editor this popup is editable: + Add step / + Add decision / +
  // Add branch attach to the selected node right inside the popup.
  host.querySelector("[data-wf-flow-expand]")?.addEventListener("click", () => {
    openFlowFullscreen({ flow }, { host: hooks.pageHost || host });
  });
  host.querySelector("#wfFlowNodeTitle")?.addEventListener("input", (event) => { const node = flow.nodes.find((item) => item.id === wfState.flowSelectedNodeId); if (node) { node.title = event.target.value; wfMarkUnsaved(draft); refreshFlowGeometry(host); } });
  host.querySelector("#wfFlowNodeDetail")?.addEventListener("input", (event) => { const node = flow.nodes.find((item) => item.id === wfState.flowSelectedNodeId); if (node) { node.detail = event.target.value; wfMarkUnsaved(draft); refreshFlowGeometry(host); } });
  host.querySelector("[data-wf-remove-flow-node]")?.addEventListener("click", () => {
    const id = wfState.flowSelectedNodeId;
    flow.nodes = flow.nodes.filter((node) => node.id !== id);
    flow.edges = flow.edges.filter((edge) => edge.sourceNodeId !== id && edge.targetNodeId !== id);
    wfState.flowSelectedNodeId = (flow.nodes[0] && flow.nodes[0].id) || null;
    wfMarkUnsaved(draft); refresh();
  });
  const removeFlow = () => { draft.flows = wfDraftFlows(draft).filter((item) => item !== flow); wfSyncStructuredMirrors(draft); wfState.flowSelectedNodeId = null; wfRevertBuildStatus(draft); wfMarkUnsaved(draft); refresh(); };
  host.querySelector("[data-wf-clear-flow]").addEventListener("click", removeFlow);
  host.querySelector("[data-wf-remove-flow]")?.addEventListener("click", removeFlow);

  // Lightweight manual node dragging: only the node.manual offset metadata
  // changes (persisted with the draft); connectors redraw live. In the
  // full-screen modal the drag is scaled by the current zoom factor.
  const canvas = host.querySelector("[data-flow-canvas]");
  if (canvas) {
    let dragId = null;
    let dragStart = null;
    let dragBase = null;
    let dragOrigin = null;
    canvas.addEventListener("pointerdown", (e) => {
      const nodeEl = e.target.closest("[data-node-id]");
      if (!nodeEl) return;
      e.preventDefault();
      const node = flow.nodes.find((n) => n.id === nodeEl.dataset.nodeId);
      if (!node) return;
      dragId = node.id;
      dragStart = { x: e.clientX, y: e.clientY };
      dragBase = (wfState.lastFlowBaseOffsets && wfState.lastFlowBaseOffsets[node.id]) || { x: 0, y: 0 };
      dragOrigin = { x: (node.manual && node.manual.x) || 0, y: (node.manual && node.manual.y) || 0 };
      const zoom = wfState.flowModalOpen ? (wfState.flowModalScale || 1) : 1;
      const onMove = (ev) => {
        const el = canvas.querySelector(`[data-node-id="${dragId}"]`);
        if (!el) return;
        const dx = (ev.clientX - dragStart.x) / zoom;
        const dy = (ev.clientY - dragStart.y) / zoom;
        el.style.left = (dragBase.x + dragOrigin.x + dx) + "px";
        el.style.top = (dragBase.y + dragOrigin.y + dy) + "px";
        node.manual = { x: dragOrigin.x + dx, y: dragOrigin.y + dy };
        bakeFlowGeometry(canvas);
      };
      const onUp = () => {
        if (node && node.manual) { wfMarkUnsaved(draft); }
        dragId = null;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });
  }
  refreshFlowGeometry(host);
}

/* ===== Email queue (agentic intake, Phase 1 prototype) ===== */
const EMAIL_QUEUE_KEY = "kh.email-queue.v1";
function loadEmailQueue(){ try { const raw = localStorage.getItem(EMAIL_QUEUE_KEY); const list = raw ? JSON.parse(raw) : []; return Array.isArray(list) ? list : []; } catch { return []; } }
function saveEmailQueue(list){ try { localStorage.setItem(EMAIL_QUEUE_KEY, JSON.stringify(list.slice(0,500))); } catch {} try { fetch('/api/email-queue/replace', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({items:list.slice(0,500)})}).catch(()=>{}); } catch {} }
async function syncEmailQueueFromServer(){ try { const res = await fetch('/api/email-queue', {cache:'no-store'}); if(!res.ok) return false; const data = await res.json(); if(data && Array.isArray(data.items)) { localStorage.setItem(EMAIL_QUEUE_KEY, JSON.stringify(data.items.slice(0,500))); return true; } } catch {} return false; }
function nextEmailId(){ const n = loadEmailQueue().reduce((m,e)=>Math.max(m, parseInt(String(e.id||'').replace(/\D/g,''),10)||0),0)+1; return "EM-" + String(n).padStart(4,'0'); }
function emailInboxAddress(){ return "knowledge-hub-intake@kh-operations.local"; }
const AI_SETTINGS_KEY = "kh.ai-settings.v1";
function loadAiSettings(){ try { const raw = localStorage.getItem(AI_SETTINGS_KEY); const s = raw ? JSON.parse(raw) : {}; return { provider: s.provider || "deterministic", hfModel: s.hfModel || "HuggingFaceH4/zephyr-7b-beta", hfToken: s.hfToken || "" }; } catch { return { provider:"deterministic", hfModel:"HuggingFaceH4/zephyr-7b-beta", hfToken:"" }; } }
function saveAiSettings(s){ try { localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(s)); } catch {} try { fetch('/api/ai-settings', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({settings:s})}).catch(()=>{}); } catch {} }
async function syncAiSettingsFromServer(){ try { const r = await fetch('/api/ai-settings',{cache:'no-store'}); if(!r.ok) return; const d = await r.json(); if(d && d.settings){ localStorage.setItem(AI_SETTINGS_KEY, JSON.stringify(d.settings)); } } catch {} }
async function aiAssistEmailTriage(item, triage){
  const s = loadAiSettings();
  if (s.provider !== "huggingface" || !s.hfToken || !s.hfModel) return null;
  const prompt = `You are an operations knowledge hub assistant. Return ONLY JSON with keys: suggestedAction (Update existing card|Create new card|No action), targetRef (KH-#### or empty), summary (short), keywords (array of strings). Email subject: ${item.subject||""}\nEmail body: ${(item.body||"").slice(0,1500)}\nExisting related cards: ${(triage.relatedCards||[]).map(r=>r.ref+" "+r.title).join("; ")}`;
  try {
    const res = await fetch("https://api-inference.huggingface.co/models/" + encodeURIComponent(s.hfModel), {
      method:"POST",
      headers:{ "Content-Type":"application/json", "Authorization":"Bearer " + s.hfToken },
      body: JSON.stringify({ inputs: prompt, parameters: { max_new_tokens: 180, temperature: 0.1, return_full_text: false } })
    });
    if (!res.ok) return { error: "HF API error " + res.status };
    const data = await res.json();
    const text = Array.isArray(data) ? (data[0]?.generated_text || "") : (data.generated_text || JSON.stringify(data));
    return { text };
  } catch (e) { return { error: String(e && e.message || e) }; }
}
function triageEmailItem(item){
  const text = (item.subject||"") + "\n" + (item.body||"");
  const refMatch = text.match(/\bKH-\d{4}\b/i);
  const directRef = refMatch ? refMatch[0].toUpperCase() : "";
  const directCard = directRef ? cards.find(c => String(c.ref).toUpperCase() === directRef) : null;
  const query = [item.subject, item.body].join(" ").replace(/\s+/g," ").trim().slice(0,280);
  const ranked = KnowledgeSearch.search({ query, scopeHierarchyNodeId: "root", cards, options: { locations: ["reference","title","keywords","hierarchy","aliases"] } }).slice(0,5).filter(r => r && r.card);
  const related = [];
  if (directCard) related.push({ ref: directCard.ref, title: directCard.title, reason: "Direct card reference found in email (" + directRef + ")", confidence: "High" });
  ranked.forEach(r => { if (related.some(x=>x.ref===r.card.ref)) return; const reason = (r.matchedLocations && r.matchedLocations.length) ? ("Matched by " + r.matchedLocations.join(", ")) : "Matched by keywords/content"; related.push({ ref: r.card.ref, title: r.card.title, reason, confidence: directCard ? "Medium" : (related.length===0 ? "Medium" : "Low") }); });
  const top = related[0];
  let suggestedAction = "Create new card"; let confidence = "Low"; let needsConfirmation = [];
  if (directCard) { suggestedAction = "Update existing card"; confidence = "High"; }
  else if (top) { suggestedAction = "Update existing card"; confidence = top.confidence || "Medium"; needsConfirmation.push("No card reference found in email. Confirm the target card before creating a draft."); }
  else { suggestedAction = "Create new card"; confidence = "Low"; needsConfirmation.push("No related card found. Manager should confirm if a new card is needed."); }
  if (!String(item.subject||"").trim()) needsConfirmation.push("Subject is missing.");
  if (!String(item.body||"").trim()) needsConfirmation.push("Email body is empty.");
  return { suggestedAction, confidence, targetRef: directCard ? directCard.ref : (top ? top.ref : ""), relatedCards: related.slice(0,5), suggestedKeywords: Array.from(new Set(String(query).toLowerCase().split(/[^a-z0-9]+/).filter(w => w.length > 3 && !["this","that","with","from","have","your","will","please","about","there","card","email","update","changed"].includes(w)))).slice(0,8), summary: String(item.body||item.subject||"").replace(/\s+/g,' ').trim().slice(0,220), needsConfirmation };
}
function receiveEmailIntoQueue(payload){
  const list = loadEmailQueue();
  const messageId = String(payload.messageId || "").trim() || ("msg-" + Date.now() + "-" + Math.random().toString(36).slice(2,8));
  if (list.some(e => e.messageId === messageId)) { showToast("This email was already received (duplicate message ID)."); return null; }
  const item = { id: nextEmailId(), messageId, threadId: String(payload.threadId || "").trim() || messageId, from: String(payload.from || "").trim(), to: String(payload.to || emailInboxAddress()).trim(), cc: String(payload.cc || "").trim(), subject: String(payload.subject || "").trim(), body: String(payload.body || "").trim(), receivedAt: payload.receivedAt || new Date().toISOString(), status: "Queued", source: payload.source || "Simulated email", attachments: Array.isArray(payload.attachments) ? payload.attachments : [] };
  item.triage = triageEmailItem(item); item.status = item.triage.needsConfirmation.length ? "Needs confirmation" : "Triaged"; list.unshift(item); saveEmailQueue(list); return item;
}
function createDraftFromEmail(emailId){
  const list = loadEmailQueue(); const item = list.find(e => e.id === emailId); if (!item) { showToast("Email not found."); return; }
  const triage = item.triage || triageEmailItem(item); const target = triage.targetRef ? cards.find(c => c.ref === triage.targetRef) : null; const isUpdate = triage.suggestedAction === "Update existing card" && !!target;
  const managerDraft = {
    id: nextWorkflowId("MD"),
    status: "MANAGER_DRAFT",
    type: isUpdate ? "UPDATE_CARD" : "NEW_CARD",
    targetCardRef: isUpdate ? target.ref : "",
    baseVersion: isUpdate ? (target.version || 1) : 0,
    baseHierarchyPath: isUpdate ? (target.path || "") : "",
    resolvedHierarchyPath: isUpdate ? (target.path || "") : "",
    sourceRequestIds: [],
    proposedTitle: isUpdate ? target.title : (item.subject || "Email request"),
    proposedSummary: isUpdate ? (target.summary || "") : (triage.summary || item.body || ""),
    proposedHierarchyChange: { suggestedTopic: null, resolutionAction: "", resolutionDetail: "", resolvedPath: isUpdate ? (target.path || "") : "" },
    sourceSections: { ["email:"+item.id]: { title: item.subject || "Email intake", summary: triage.summary || item.body || "", tables: [], flows: [], textSections: [], attachments: [], relatedCards: (triage.relatedCards||[]).map(r=>r.ref), keywords: triage.suggestedKeywords || [], sourceTitle: "Email " + item.id, sourceFiles: [{name:"Email "+item.id, type:"email", size:0, uploadedAt:item.receivedAt}] } },
    conflicts: [],
    noteToManager: ("Created from email " + item.id + " (" + (item.from || "unknown sender") + "). " + (triage.needsConfirmation||[]).join(" ")).trim(),
    effectiveDate: "immediate",
    effectiveDateValue: "",
    createdBy: (typeof CURRENT_MANAGER !== "undefined" && CURRENT_MANAGER) ? CURRENT_MANAGER : "Manager",
    createdAt: wfNow(),
    updatedAt: wfNow(),
  };
  ManagerDraftRepository.insert(managerDraft);
  item.status = "Draft created"; item.linkedDraftId = managerDraft.id; item.managerDecisionAt = wfNow(); item.managerDecisionBy = managerDraft.createdBy; saveEmailQueue(list);
  try { wfAudit("EMAIL_DRAFT_CREATED", { actor: managerDraft.createdBy, draftId: managerDraft.id, cardRef: managerDraft.targetCardRef || "", metadata: { emailId: item.id, action: triage.suggestedAction } }); } catch(e) {}
  showToast("Draft " + managerDraft.id + " created from " + item.id + ".");
  try { openManagerDraftEditor(managerDraft.id); } catch(e) { activateView("drafts"); }
}

async function analyzeDocumentText(text, filename){
  const query = (text||"").slice(0,2000);
  const ranked = (typeof KnowledgeSearch !== "undefined" && KnowledgeSearch.search) ? KnowledgeSearch.search({ query, scopeHierarchyNodeId: "root", cards }).slice(0,5) : [];
  const lines = (text||"").split(/\n+/).map(s=>s.trim()).filter(Boolean).slice(0,30);
  const suggestedTitle = lines[0] ? lines[0].slice(0,120) : (filename||"Uploaded document");
  const kws = Array.from(new Set(query.toLowerCase().split(/[^a-z0-9]+/).filter(w=>w.length>3 && !["this","that","with","from","have","your","will","please"].includes(w)))).slice(0,10);
  const result = {
    filename: filename||"document",
    suggestedTitle,
    suggestedKeywords: kws,
    similarCards: ranked.slice(0,3).map(r=>({ref:r.card?.ref, title:r.card?.title, score:r.score})),
    preview: query.slice(0,600),
    aiSuggestion: null
  };
  const ai = loadAiSettings ? loadAiSettings() : {provider:"deterministic"};
  if (ai.provider === "huggingface" && ai.hfToken && ai.hfModel){
    try {
      const prompt = `Analyze this document text and return JSON with keys: suggestedTitle, suggestedKeywords (array), isProcess (boolean), suggestedSteps (array of short strings), notes (string). Text: ${query.slice(0,1200)}`;
      const res = await fetch("https://api-inference.huggingface.co/models/" + encodeURIComponent(ai.hfModel), {method:"POST", headers:{"Content-Type":"application/json","Authorization":"Bearer "+ai.hfToken}, body: JSON.stringify({inputs:prompt, parameters:{max_new_tokens:250,temperature:0.2,return_full_text:false}})});
      if (res.ok){ const d = await res.json(); result.aiRaw = Array.isArray(d)?(d[0]?.generated_text||""):(d.generated_text||JSON.stringify(d)); }
    } catch(e){ result.aiError = String(e); }
  }
  return result;
}
async function renderEmailQueue(){
  await syncEmailQueueFromServer();
  await syncAiSettingsFromServer();
  const ai = loadAiSettings();
  const host = $("#emailQueuePanel");
  if (!host) return;
  const list = loadEmailQueue();
  const rows = list.map((item) => {
    const t = item.triage || triageEmailItem(item);
    const related = (t.relatedCards||[]).slice(0,3).map(r => '<div class="review-line"><strong>' + escapeHtml(r.ref) + '</strong><span>' + escapeHtml(r.title) + ' <small style="color:var(--muted)">- ' + escapeHtml(r.reason) + '</small></span></div>').join("") || '<p class="wf-hint">No related card found.</p>';
    const needs = (t.needsConfirmation||[]).length ? '<div class="wf-hint" style="color:#9a5b00"><strong>Manager confirmation needed:</strong> ' + escapeHtml(t.needsConfirmation.join(" ")) + '</div>' : '<div class="wf-hint" style="color:#1f6a45"><strong>Ready for manager review:</strong> suggestion is clear enough to draft.</div>';
    return '<div class="wf-match-box" style="margin:0 0 12px">' +
      '<div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap"><strong>' + escapeHtml(item.id) + ' - ' + escapeHtml(item.subject || "(No subject)") + '</strong><span class="status ' + (item.status==="Draft created"?"ready":item.status==="Rejected"?"rejected":"needs") + '">' + escapeHtml(item.status) + '</span></div>' +
      '<small>From: ' + escapeHtml(item.from || "-") + ' | To: ' + escapeHtml(item.to || emailInboxAddress()) + (item.cc ? ' | CC: ' + escapeHtml(item.cc) : '') + ' | Received: ' + escapeHtml(wfDisplayTime(item.receivedAt)) + '</small>' +
      '<small>Source: ' + escapeHtml(item.source || "Email") + ' | Message ID: ' + escapeHtml(item.messageId || "-") + '</small>' +
      '<div class="review-line"><strong>Suggestion</strong><span>' + escapeHtml(t.suggestedAction) + ' (' + escapeHtml(t.confidence) + ' confidence)' + (t.targetRef ? ' | Target: ' + escapeHtml(t.targetRef) : '') + (t.aiSuggestion ? ' | Local AI: ' + escapeHtml(t.aiSuggestion) : '') + '</span></div>' +
      '<div class="review-line"><strong>Summary</strong><span>' + escapeHtml(t.summary || item.body || "-") + '</span></div>' +
      '<div class="review-line"><strong>Keywords</strong><span>' + escapeHtml((t.suggestedKeywords||[]).join(", ") || "-") + '</span></div>' +
      '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">Related cards / reasons</summary>' + related + '</details>' +
      ((item.attachments && item.attachments.length) ? '<div class="review-line"><strong>Attachments</strong><span>' + escapeHtml(item.attachments.map(a=>a.name+" ("+(a.size||0)+" bytes)").join(", ")) + '</span></div>' : '') +
      '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:700">Email body (incl. extracted attachments)</summary><pre style="white-space:pre-wrap;margin:8px 0 0;font:inherit">' + escapeHtml(item.body || "-") + '</pre></details>' +
      needs +
      '<div class="action-row" style="justify-content:flex-start;margin-top:10px;flex-wrap:wrap">' +
        '<button class="button button-primary" type="button" data-email-draft="' + escapeHtml(item.id) + '">Create draft from email</button>' +
        '<button class="button" type="button" data-email-triage="' + escapeHtml(item.id) + '">Re-run triage</button>' +
        '<button class="button button-quiet" type="button" data-email-reject="' + escapeHtml(item.id) + '">Reject / no action</button>' +
        '<button class="button" type="button" id="runLocalAiBtn" data-email-id="' + escapeHtml(item.id) + '">Run local AI</button>' +
      '</div></div>';
  }).join("");
  host.innerHTML = '<div class="wf-match-box" style="margin:0 0 14px"><strong>Simulated inbox (Phase 1 working prototype)</strong><small>Test inbox address (for CC/To): <code>' + escapeHtml(emailInboxAddress()) + '</code></small><small>This static prototype cannot receive real internet email by itself. To test now, paste the email below and it enters the same queue/triage flow. For real email: connect a domain mailbox (Microsoft 365/Google Workspace/Cloudflare Email Routing) to a webhook/backend that inserts into this queue.</small><div class="action-row" style="justify-content:flex-start;margin-top:8px"><button class="button" type="button" id="copyInboxAddress">Copy inbox address</button></div></div>' +
    '<div class="wf-match-box" style="margin:0 0 14px"><strong>Receive / simulate incoming email</strong><div class="intake-options" style="margin-top:10px"><label>From<input id="emailFrom" placeholder="sender@example.com"></label><label>To<input id="emailTo" value="' + escapeHtml(emailInboxAddress()) + '"></label><label>CC<input id="emailCc" placeholder="' + escapeHtml(emailInboxAddress()) + '"></label><label>Subject<input id="emailSubject" placeholder="Refund process update"></label></div><label style="display:grid;gap:6px;margin-top:10px">Email body<textarea id="emailBody" rows="6" placeholder="Paste the email content here..."></textarea></label><div class="action-row" style="justify-content:flex-start;margin-top:10px;flex-wrap:wrap"><button class="button button-primary" type="button" id="receiveEmailBtn">Receive email into queue</button><button class="button" type="button" id="seedEmailBtn">Add sample email</button></div></div>' +
    '<div class="wf-match-box" style="margin:0 0 14px"><strong>AI assist (optional, free)</strong><small>Default: built-in deterministic triage (works offline, no account). Optional: Hugging Face Inference API for extra summary/suggestion (free HF token). No auto-publish.</small>' +
    '<div class="intake-options" style="margin-top:10px">' +
      '<label>Mode<select id="aiProvider"><option value="deterministic"' + (ai.provider!=="huggingface"?" selected":"") + '>Built-in (free, no account)</option><option value="huggingface"' + (ai.provider==="huggingface"?" selected":"") + '>Hugging Face Inference API (free token)</option></select></label>' +
      '<label>HF model<input id="aiHfModel" value="' + escapeHtml(ai.hfModel || "HuggingFaceH4/zephyr-7b-beta") + '" placeholder="HuggingFaceH4/zephyr-7b-beta"></label>' +
      '<label>HF token<input id="aiHfToken" type="password" value="' + escapeHtml(ai.hfToken || "") + '" placeholder="hf_..."></label>' +
    '</div>' +
    '<div class="action-row" style="justify-content:flex-start;margin-top:8px;flex-wrap:wrap"><button class="button" type="button" id="saveAiSettingsBtn">Save AI settings</button><button class="button" type="button" id="downloadLocalAiBtn">Download local AI model (browser)</button></div><small>Local model option uses Hugging Face Transformers.js in-browser (downloads once, then cached by browser). Best for small triage/classification; not full autonomous management.</small></div>' +
    '<div class="wf-match-box" style="margin:0 0 14px"><strong>Analyze document (AI-assisted)</strong><small>Upload .txt/.md/.csv (PDF text is extracted automatically). For Word, Excel, PowerPoint, or scanned PDFs, open the file, copy the key content, then paste it below. The system checks for similar existing cards and suggests a title, keywords, and format.</small>' +
    '<div style="display:grid;gap:8px;margin-top:10px">' +
      '<label>Upload file (.txt, .md, .csv)<input id="analyzeDocFile" type="file" accept=".txt,.md,.csv,.json,text/*"></label>' +
      '<label>Or paste text (recommended for Office files)<textarea id="analyzeDocText" rows="5" placeholder="Paste extracted or copied text here (from Word/Excel/PowerPoint/PDF). Include headings and key steps if possible..."></textarea></label>' +
      '<div class="action-row" style="justify-content:flex-start;flex-wrap:wrap"><button class="button button-primary" type="button" id="analyzeDocBtn">Analyze document</button></div>' +
      '<div id="analyzeDocResult" class="wf-hint"></div>' +
    '</div></div>' +    '<div class="wf-match-box" style="margin:0 0 14px"><strong>Queue (' + list.length + ')</strong><small>Multiple emails are supported. Each is triaged, linked to related cards/keywords, and waits for Manager confirmation.</small></div>' + (rows || '<p class="empty-state">No emails in queue yet.</p>') +
    '<div class="wf-match-box" style="margin-top:14px"><strong>How to connect real email (production)</strong><small>1) Use a real domain/mailbox (Microsoft 365/Google Workspace) or Cloudflare Email Routing. 2) Forward/CC to an inbox webhook endpoint. 3) Backend receives message (Graph/IMAP/webhook), stores it, runs triage, and shows it in this queue. 4) Manager confirms draft/publish. This prototype already uses the same queue/triage/draft flow.</small></div>';
  $("#copyInboxAddress")?.addEventListener("click", async () => { try { await navigator.clipboard.writeText(emailInboxAddress()); showToast("Inbox address copied."); } catch { showToast(emailInboxAddress()); } });
  $("#receiveEmailBtn")?.addEventListener("click", () => { const item = receiveEmailIntoQueue({ from: $("#emailFrom")?.value || "", to: $("#emailTo")?.value || emailInboxAddress(), cc: $("#emailCc")?.value || "", subject: $("#emailSubject")?.value || "", body: $("#emailBody")?.value || "", source: "Simulated email" }); if (item) { showToast(item.id + " received and triaged."); renderEmailQueue(); } });
  $("#seedEmailBtn")?.addEventListener("click", () => { const sample = receiveEmailIntoQueue({ from: "ops.agent@company.example", to: emailInboxAddress(), cc: emailInboxAddress(), subject: "Cigna refund follow-up steps changed", body: "Hi team, please update the Cigna UAE reimbursement process. The follow-up should happen after 10 business days instead of 5. Related to KH-0184. Please review the refund checklist.", source: "Sample email" }); if (sample) { showToast("Sample email added."); renderEmailQueue(); } });
  $("#saveAiSettingsBtn")?.addEventListener("click", () => { saveAiSettings({ provider: $("#aiProvider")?.value || "deterministic", hfModel: $("#aiHfModel")?.value || "", hfToken: $("#aiHfToken")?.value || "" }); showToast("AI settings saved."); });
  $("#analyzeDocBtn")?.addEventListener("click", async () => {
    const fileInput = $("#analyzeDocFile");
    const textArea = $("#analyzeDocText");
    let text = (textArea && textArea.value) ? textArea.value : "";
    const file = fileInput && fileInput.files && fileInput.files[0];
    if (file && !text) {
      try { text = await file.text(); } catch(e) { showToast("Could not read file."); return; }
    }
    if (!text || !text.trim()) { showToast("Please upload a text file or paste content."); return; }
    const resEl = $("#analyzeDocResult");
    if (resEl) resEl.innerHTML = "Analyzing...";
    try {
      const result = await analyzeDocumentText(text, file ? file.name : "pasted text");
      const sims = (result.similarCards||[]).map(c => c.ref + " (" + (c.title||"") + ")").join(", ") || "None found";
      let html = "<strong>Suggested title:</strong> " + escapeHtml(result.suggestedTitle) + "<br><strong>Suggested keywords:</strong> " + escapeHtml((result.suggestedKeywords||[]).join(", ")) + "<br><strong>Similar cards:</strong> " + escapeHtml(sims);
      if (result.aiRaw) html += "<br><strong>AI notes:</strong> " + escapeHtml(String(result.aiRaw).slice(0,400));
      if (result.aiError) html += "<br><em>AI error: " + escapeHtml(result.aiError) + "</em>";
      html += "<br><br><em>Next steps: if a similar card is a good match, consider updating it. If not, create a new card with the suggested title/keywords. For process docs, add steps/table in the draft editor.</em>";
      if (resEl) resEl.innerHTML = html;
    } catch(e) {
      if (resEl) resEl.innerHTML = "Error: " + escapeHtml(String(e));
    }
  });
  host.querySelectorAll("[data-email-draft]").forEach(btn => btn.addEventListener("click", () => createDraftFromEmail(btn.dataset.emailDraft)));
  host.querySelectorAll("[data-email-triage]").forEach(btn => btn.addEventListener("click", () => { const list = loadEmailQueue(); const item = list.find(e=>e.id===btn.dataset.emailTriage); if (!item) return; item.triage = triageEmailItem(item); item.status = item.triage.needsConfirmation.length ? "Needs confirmation" : "Triaged"; saveEmailQueue(list); renderEmailQueue(); showToast(item.id + " triaged."); }));
  host.querySelectorAll("[data-email-reject]").forEach(btn => btn.addEventListener("click", () => { const list = loadEmailQueue(); const item = list.find(e=>e.id===btn.dataset.emailReject); if (!item) return; item.status = "Rejected"; item.managerDecisionAt = wfNow(); item.managerDecisionBy = (typeof CURRENT_MANAGER!=="undefined"&&CURRENT_MANAGER)?CURRENT_MANAGER:"Manager"; saveEmailQueue(list); renderEmailQueue(); showToast(item.id + " marked as no action."); }));
}
/* ===== Voice dictation for search ===== */
let voiceRecognition = null; let voiceListening = false; let lastSpacePress = 0;
function setVoiceStatus(msg, show=true){ const el=$("#voiceSearchStatus"); if(!el) return; el.style.display = show && msg ? "block" : "none"; el.textContent = msg || ""; }
function stopVoiceDictation(){ if (voiceRecognition && voiceListening) { try { voiceRecognition.stop(); } catch {} } voiceListening=false; const btn=$("#voiceSearchBtn"); if(btn) btn.textContent="🎤"; }
function startVoiceDictation(){ const SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR) { setVoiceStatus("Voice dictation is not supported in this browser. Use Chrome/Edge on desktop or Android, or type your search."); showToast("Voice dictation not supported in this browser."); return; } if (voiceListening) { stopVoiceDictation(); setVoiceStatus("Dictation stopped."); return; } const rec = new SR(); voiceRecognition = rec; rec.lang = "en-US"; rec.interimResults = true; rec.continuous = false; let finalText = ""; voiceListening = true; const btn=$("#voiceSearchBtn"); if(btn) btn.textContent="⏺"; setVoiceStatus("Listening... speak your search. (Press mic or Space twice to stop)"); rec.onresult = (e) => { let interim = ""; for (let i = e.resultIndex; i < e.results.length; i++) { const t = e.results[i][0].transcript; if (e.results[i].isFinal) finalText += t + " "; else interim += t; } const input = $("#searchInput"); if (input) { input.value = (finalText + interim).trim(); input.focus(); } }; rec.onerror = (e) => { voiceListening=false; if(btn) btn.textContent="🎤"; setVoiceStatus("Dictation error: " + (e.error || "unknown") + ". You can type your search."); }; rec.onend = () => { const wasListening = voiceListening; voiceListening=false; if(btn) btn.textContent="🎤"; const input = $("#searchInput"); const value = input ? input.value.trim() : ""; if (value) { setVoiceStatus("Dictation captured: \"" + value + "\". Searching relevant cards..."); $("#searchForm")?.dispatchEvent(new Event("submit", {cancelable:true, bubbles:true})); } else if (wasListening) { setVoiceStatus("No speech detected. Try again or type your search."); } }; try { rec.start(); } catch (e) { voiceListening=false; if(btn) btn.textContent="🎤"; setVoiceStatus("Could not start dictation. Please allow microphone access."); } }
document.addEventListener("DOMContentLoaded", () => { const vb = $("#voiceSearchBtn"); if (vb) vb.addEventListener("click", startVoiceDictation); document.addEventListener("keydown", (e) => { if (e.code !== "Space") return; if ($("#aiState") && !$("#aiState").hidden) return; const tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase(); const typing = tag === "input" || tag === "textarea" || tag === "select" || (document.activeElement && document.activeElement.isContentEditable); if (typing) return; const now = Date.now(); if (now - lastSpacePress < 400) { e.preventDefault(); startVoiceDictation(); lastSpacePress = 0; } else { lastSpacePress = now; } }); });



/* ===== Announcements / Events / Celebrations posts (simple modal) ===== */
const INFO_POSTS_KEY = "kh.info-posts.v1";
function loadInfoPosts(){ try { const raw = localStorage.getItem(INFO_POSTS_KEY); const list = raw ? JSON.parse(raw) : []; return Array.isArray(list)?list:[]; } catch { return []; } }
function saveInfoPosts(list){ try { localStorage.setItem(INFO_POSTS_KEY, JSON.stringify(list.slice(0,300))); } catch {} }
function infoPostId(){ return "POST-" + Date.now().toString(36).toUpperCase().slice(-6); }

function openInfoPostModal(){
  const old = document.getElementById("infoPostModal"); if (old) old.remove();
  const overlay = document.createElement("div");
  overlay.id = "infoPostModal";
  overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;padding:16px;z-index:9999;";
  overlay.innerHTML = '<div style="background:#fff;border-radius:12px;max-width:560px;width:100%;max-height:90vh;overflow:auto;padding:16px;box-shadow:0 20px 60px rgba(0,0,0,.2)">'
    + '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px"><strong style="font-size:1.1rem">New post (Manager approval required)</strong><button class="button button-quiet" type="button" id="closeInfoPostModal">Close</button></div>'
    + '<div style="display:grid;gap:10px">'
    + '<label>Type<select id="infoPostType"><option value="Announcement">Announcement</option><option value="Event">Event</option><option value="Celebration">Celebration</option></select></label>'
    + '<label id="infoPostDateLabel" style="display:none">Event date<input id="infoPostDate" type="date"></label>'
    + '<label>Section<input id="infoPostSection" placeholder="General / Upcoming / Team milestones"></label>'
    + '<label>Title<input id="infoPostTitle" placeholder="Title"></label>'
    + '<label>Details<textarea id="infoPostBody" rows="4" placeholder="Details..."></textarea></label>'
    + '</div>'
    + '<div class="action-row" style="justify-content:flex-end;margin-top:12px;gap:8px;flex-wrap:wrap"><button class="button button-primary" type="button" id="submitInfoPostBtn">Submit for approval</button></div>'
    + '</div>';
  document.body.appendChild(overlay);
  const typeEl = overlay.querySelector("#infoPostType");
  const dateLabel = overlay.querySelector("#infoPostDateLabel");
  function syncFields(){ const t = typeEl && typeEl.value; if (dateLabel) dateLabel.style.display = t === "Event" ? "block" : "none"; }
  typeEl && typeEl.addEventListener("change", syncFields); syncFields();
  overlay.querySelector("#closeInfoPostModal") && overlay.querySelector("#closeInfoPostModal").addEventListener("click", ()=>overlay.remove());
  overlay.addEventListener("click", (e)=>{ if (e.target === overlay) overlay.remove(); });
  overlay.querySelector("#submitInfoPostBtn") && overlay.querySelector("#submitInfoPostBtn").addEventListener("click", ()=>{
    const title = (overlay.querySelector("#infoPostTitle")||{}).value || "";
    const body = (overlay.querySelector("#infoPostBody")||{}).value || "";
    const type = (typeEl||{}).value || "Announcement";
    const section = ((overlay.querySelector("#infoPostSection")||{}).value || "").trim() || (type==="Event"?"Upcoming":type==="Celebration"?"Team milestones":"General");
    const eventDate = ((overlay.querySelector("#infoPostDate")||{}).value || "");
    if (!title.trim() || !body.trim()) { showToast("Please add title and details."); return; }
    const list = loadInfoPosts();
    list.unshift({ id: infoPostId(), type, section, title: title.trim(), body: body.trim(), eventDate, status: "PENDING", submittedBy: (typeof currentWorkspace==="function" && currentWorkspace()==="manager")?"Manager":"Agent", createdAt: new Date().toISOString() });
    saveInfoPosts(list);
    showToast("Post submitted for Manager approval.");
    overlay.remove();
    if (typeof renderCurrentInfo === "function") renderCurrentInfo();
    else location.reload && location.reload();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("newInfoPostBtn");
  if (btn) btn.addEventListener("click", openInfoPostModal);
});


async function localAiClassifyEmail(item){
  const pipe = await loadLocalAiModel();
  if (!pipe) return null;
  const text = ((item.subject||"") + ". " + (item.body||"")).slice(0,1000);
  const labels = ["update existing knowledge card", "create new knowledge card", "no action needed"];
  const out = await pipe(text, labels, { multi_label: false });
  return out;
}
document.addEventListener("DOMContentLoaded", () => {
  // add button into AI settings area when rendered
  document.addEventListener("click", async (e) => {
    if (e.target && e.target.id === "downloadLocalAiBtn") {
      e.preventDefault();
      await loadLocalAiModel();
    }
    if (e.target && e.target.id === "runLocalAiBtn") {
      e.preventDefault();
      const id = e.target.getAttribute("data-email-id");
      const list = loadEmailQueue();
      const item = list.find(x=>x.id===id);
      if (!item) return;
      showToast("Running local AI classification...");
      try {
        const out = await localAiClassifyEmail(item);
        if (out && out.labels && out.labels.length) {
          const top = out.labels[0];
          const map = {"update existing knowledge card":"Update existing card","create new knowledge card":"Create new card","no action needed":"No action"};
          const suggestion = map[top] || top;
          item.triage = item.triage || triageEmailItem(item);
          item.triage.aiSuggestion = suggestion;
          item.triage.aiScores = out.labels.map((l,i)=>({label:l, score:out.scores[i]})).slice(0,3);
          saveEmailQueue(list);
          renderEmailQueue();
          showToast("Local AI suggestion: " + suggestion);
        }
      } catch(err) { console.error(err); showToast("Local AI failed: " + (err && err.message ? err.message : err)); }
    }
  });
});


/* ===== Local Ollama AI assistant (Agent view) =====
   All prompts are sent to /api/ollama/* on this machine. The server proxy talks
   only to Ollama at localhost:11434 (or OLLAMA_HOST if explicitly configured). */
const OLLAMA_CHAT_KEY = "kh.ollama.chat.v1";
const OLLAMA_MODEL_KEY = "kh.ollama.model.v1";
const ollamaState = {
  running: false,
  models: [],
  model: "",
  messages: [],
  busy: false,
  statusChecked: false,
  listening: false,
  recognition: null,
};

function aiWelcomeMessage() {
  return {
    id: "ai-" + Date.now().toString(36),
    role: "assistant",
    content: "Hi. Ask me by keywords and I will point you to an approved card. If none fits, I will say so and prepare a new-card draft with a title, keywords, location hint, and text/table/steps you can review.",
    meta: { decision: "clarify", matchedRefs: [], questions: [], proposal: null, sourceQuery: "" },
  };
}

function aiSafeGet(key) { try { return localStorage.getItem(key) || ""; } catch (e) { return ""; } }
function aiSafeSet(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }

function aiLoadChatHistory() {
  try {
    const raw = localStorage.getItem(OLLAMA_CHAT_KEY);
    const list = raw ? JSON.parse(raw) : [];
    ollamaState.messages = Array.isArray(list) && list.length
      ? list.filter((m) => m && ["user", "assistant"].includes(m.role) && String(m.content || "").trim()).slice(-20)
      : [aiWelcomeMessage()];
  } catch (e) {
    ollamaState.messages = [aiWelcomeMessage()];
  }
}

function aiSaveChatHistory() {
  try {
    const slim = ollamaState.messages.slice(-20).map((m) => ({
      id: m.id,
      role: m.role,
      content: String(m.content || "").slice(0, 8000),
      meta: m.meta ? { ...m.meta, raw: undefined } : undefined,
    }));
    localStorage.setItem(OLLAMA_CHAT_KEY, JSON.stringify(slim));
  } catch (e) {}
}

function aiSetStatus(text, kind) {
  const el = $("#aiStatusText");
  const dot = $("#aiStatusDot");
  if (el) el.textContent = text;
  if (dot) {
    dot.classList.toggle("is-online", kind === "online");
    dot.classList.toggle("is-offline", kind === "offline");
  }
}

function aiFormatText(value) {
  return escapeHtml(String(value == null ? "" : value)).replace(/\n/g, "<br>");
}

function aiCurrentModel() {
  const select = $("#aiModelSelect");
  return (select && select.value) || ollamaState.model || "qwen2.5:7b-instruct";
}

function aiGetMatches(query, limit = 6) {
  const all = Array.isArray(cards) ? cards : [];
  const q = String(query || "").trim();
  if (!q || typeof KnowledgeSearch === "undefined" || !KnowledgeSearch.search) return [];
  try {
    return KnowledgeSearch.search({ query: q, scopeHierarchyNodeId: "root", cards: all }).slice(0, limit);
  } catch (e) {
    return [];
  }
}

function aiRenderModelSelect() {
  const select = $("#aiModelSelect");
  if (!select) return;
  const models = ollamaState.models || [];
  if (!models.length) { select.hidden = true; select.innerHTML = ""; return; }
  let chosen = ollamaState.model || aiSafeGet(OLLAMA_MODEL_KEY) || "";
  if (!models.includes(chosen)) chosen = models.includes("qwen2.5:7b-instruct") ? "qwen2.5:7b-instruct" : models[0];
  ollamaState.model = chosen;
  select.innerHTML = models.map((name) => `<option value="${escapeHtml(name)}"${name === chosen ? " selected" : ""}>${escapeHtml(name)}</option>`).join("");
  select.hidden = false;
}

async function aiRefreshStatus() {
  aiSetStatus("Checking local AI…", "checking");
  try {
    const res = await fetch("/api/ollama/status", { cache: "no-store" });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) throw new Error(data.error || "Local server does not expose Ollama");
    ollamaState.running = !!data.running;
    ollamaState.models = Array.isArray(data.models) ? data.models : [];
    aiRenderModelSelect();
    if (ollamaState.running && ollamaState.models.length) {
      aiSetStatus("Ollama ready · " + ollamaState.models.length + " local model" + (ollamaState.models.length === 1 ? "" : "s"), "online");
    } else if (ollamaState.running) {
      aiSetStatus("Ollama is running, but no models found. Pull one with: ollama pull qwen2.5:7b-instruct", "offline");
    } else {
      aiSetStatus("Ollama not reachable. Start it, then Refresh. Local setup: python server.py", "offline");
    }
  } catch (e) {
    ollamaState.running = false;
    ollamaState.models = [];
    aiRenderModelSelect();
    aiSetStatus("Run this app with python server.py (not python -m http.server) to enable local AI.", "offline");
  }
  ollamaState.statusChecked = true;
}

function aiRenderContext(query) {
  const summary = $("#aiContextSummary");
  const host = $("#aiCardContext");
  const all = Array.isArray(cards) ? cards : [];
  const matches = aiGetMatches(query, 8);
  const list = matches.length ? matches.map((r) => r.card) : all.slice(0, 12);
  if (summary) summary.textContent = all.length + " approved card" + (all.length === 1 ? "" : "s") + " indexed locally" + (query && matches.length ? " · " + matches.length + " matched this question" : ".");
  if (!host) return;
  if (!list.length) { host.innerHTML = `<p class="wf-hint">No approved cards available yet.</p>`; return; }
  host.innerHTML = list.map((card) => `
    <div class="ai-context-card">
      <strong><code>${escapeHtml(card.ref || "")}</code> · ${escapeHtml(card.title || "")}</strong>
      <small>${escapeHtml(card.path || "")}</small>
      <small>${escapeHtml((card.keywords || []).join(", "))}</small>
    </div>`).join("");
}

function aiBuildSystemPrompt(query, matches) {
  const all = Array.isArray(cards) ? cards : [];
  const catalogue = all.slice(0, 60).map((c) => ({
    ref: c.ref || "",
    title: c.title || "",
    path: c.path || c.hierarchyPathLabel || "",
    keywords: Array.isArray(c.keywords) ? c.keywords.slice(0, 12) : [],
    summary: String(c.summary || "").slice(0, 260),
  }));
  const ranked = matches.map((r, i) => ({
    rank: i + 1,
    ref: r.card.ref || "",
    title: r.card.title || "",
    path: r.card.path || "",
    reason: (r.match && r.match.reason) || "",
  }));
  return [
    "You are the Knowledge Hub assistant running locally with Ollama inside a prototype app.",
    "Use only the supplied approved cards to say what knowledge already exists. Never invent a card reference, policy, or approval.",
    "If a relevant card exists, identify it and explain briefly why it matches. If the request is ambiguous, ask at most two short clarifying questions.",
    "If no suitable card exists, say clearly that no approved card was found and propose a NEW CARD draft with a title, keywords, summary, location hint, and the most useful format.",
    "When the user asks for text, a table, or process steps, include ready-to-use content in the proposal fields. Keep answers concise and operational.",
    "Return ONLY one JSON object. No prose outside the JSON, no markdown fences.",
    "JSON shape: {\"answer\":\"...\",\"decision\":\"found|clarify|new_card\",\"matchedRefs\":[\"KH-....\"],\"questions\":[\"...\"],\"proposal\":{\"title\":\"...\",\"keywords\":[\"...\"],\"summary\":\"...\",\"format\":\"text|table|flow\",\"pathHint\":\"...\",\"text\":\"...\",\"table\":{\"title\":\"...\",\"columns\":[\"...\"],\"rows\":[[\"...\"]]},\"flow\":{\"title\":\"...\",\"nodes\":[{\"id\":\"n1\",\"type\":\"step|decision\",\"title\":\"...\",\"detail\":\"...\"}],\"edges\":[{\"id\":\"e1\",\"sourceNodeId\":\"n1\",\"targetNodeId\":\"n2\",\"label\":\"\"}]}}}",
    "Use null for proposal fields that do not apply. If there is no table, set table to null. If there is no flow, set flow to null.",
    "If proposal.format is table, proposal.table MUST be an object with columns and at least two rows. If proposal.format is flow, proposal.flow MUST be an object with nodes and edges, or proposal.steps MUST be an array of step objects.",
    "Approved cards (JSON): " + JSON.stringify(catalogue).slice(0, 14000),
    "Card search results for this message (JSON): " + JSON.stringify(ranked),
    "User message: " + String(query || "").slice(0, 4000),
  ].join("\n");
}

function aiParseJsonLoose(text) {
  let value = String(text || "").trim();
  value = value.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "").trim();
  const first = value.indexOf("{");
  const last = value.lastIndexOf("}");
  if (first >= 0 && last > first) value = value.slice(first, last + 1);
  // Small local models sometimes emit raw newlines/tabs inside JSON strings.
  // Replace control characters with spaces before parsing so the reply still works.
  value = value.replace(/[\u0000-\u001F]+/g, " ");
  try { return JSON.parse(value); } catch (e) { return null; }
}

function aiMessageHtml(message, index) {
  const meta = message.meta || {};
  const isError = !!meta.error;
  const refs = (Array.isArray(meta.matchedRefs) && meta.matchedRefs.length)
    ? meta.matchedRefs
    : (Array.isArray(meta.matches) ? meta.matches.slice(0, 2).map((m) => m.ref).filter(Boolean) : []);
  const proposal = meta.proposal || null;
  let actions = "";
  refs.slice(0, 3).forEach((ref) => {
    actions += `<button class="button" type="button" data-ai-open="${escapeHtml(ref)}">Open ${escapeHtml(ref)}</button>`;
  });
  if (meta.decision === "new_card" || !refs.length) {
    actions += `<button class="button button-primary" type="button" data-ai-apply="draft" data-ai-index="${index}">Create new card draft</button>`;
  }
  if (proposal) {
    if (proposal.summary || proposal.text) actions += `<button class="button" type="button" data-ai-apply="text" data-ai-index="${index}">Use text</button>`;
    if (proposal.table || proposal.rows) actions += `<button class="button" type="button" data-ai-apply="table" data-ai-index="${index}">Use table</button>`;
    if (proposal.flow || proposal.steps || proposal.process) actions += `<button class="button" type="button" data-ai-apply="flow" data-ai-index="${index}">Use steps</button>`;
  }
  const questions = Array.isArray(meta.questions) ? meta.questions.filter(Boolean).slice(0, 3) : [];
  const pathHint = proposal && (proposal.pathHint || proposal.suggestedPathHint);
  return `
    <div class="ai-message ${escapeHtml(message.role)}${isError ? " error" : ""}">
      <span class="ai-message-label">${message.role === "user" ? "You" : (isError ? "Local AI · error" : "Local AI · Ollama")}</span>
      <div class="ai-message-text">${aiFormatText(message.content)}</div>
      ${questions.length ? `<div class="ai-message-meta"><strong>Confirm:</strong> ${questions.map((q) => aiFormatText(q)).join(" · ")}</div>` : ""}
      ${pathHint ? `<div class="ai-message-meta"><strong>Suggested location:</strong> ${escapeHtml(pathHint)}</div>` : ""}
      ${actions ? `<div class="ai-message-actions">${actions}</div>` : ""}
    </div>`;
}

function aiRenderChat() {
  const host = $("#aiChatLog");
  if (!host) return;
  host.innerHTML = ollamaState.messages.map(aiMessageHtml).join("") +
    (ollamaState.busy ? `<div class="ai-message assistant"><span class="ai-message-label">Local AI · Ollama</span><span class="ai-typing" aria-label="AI is thinking"><span></span><span></span><span></span></span></div>` : "");
  host.scrollTop = host.scrollHeight;
}

function aiPreviousUserText(index) {
  for (let i = index - 1; i >= 0; i--) {
    if (ollamaState.messages[i] && ollamaState.messages[i].role === "user") return String(ollamaState.messages[i].content || "");
  }
  return "";
}

async function aiSendMessage(rawText) {
  const text = String(rawText || "").trim();
  if (!text || ollamaState.busy) return;
  const matches = aiGetMatches(text, 6);
  ollamaState.messages.push({
    id: "ai-" + Date.now().toString(36) + "-u",
    role: "user",
    content: text,
    meta: { at: new Date().toISOString(), matches: matches.map((r) => ({ ref: r.card.ref, title: r.card.title, score: r.score })) },
  });
  ollamaState.busy = true;
  aiRenderChat();
  aiRenderContext(text);
  const input = $("#aiChatInput");
  if (input) input.value = "";

  try {
    const apiMessages = [
      { role: "system", content: aiBuildSystemPrompt(text, matches) },
      ...ollamaState.messages.filter((m) => m.role !== "system").slice(-12).map((m) => ({ role: m.role, content: String(m.content || "").slice(0, 10000) })),
    ];
    const response = await fetch("/api/ollama/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: aiCurrentModel(), messages: apiMessages, temperature: 0.2 }),
    });
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) throw new Error(data.error || ("Local AI request failed (HTTP " + response.status + ")"));
    const raw = String((data.message && data.message.content) || "").trim();
    const parsed = aiParseJsonLoose(raw);
    const fallback = {
      answer: raw || "I could not read a response from the local model.",
      decision: matches.length ? "found" : "new_card",
      matchedRefs: matches.slice(0, 1).map((r) => r.card.ref),
      questions: [],
      proposal: null,
    };
    const plan = parsed && typeof parsed === "object" ? parsed : fallback;
    if (plan.proposal && typeof plan.proposal === "object") {
      const format = String(plan.proposal.format || "").toLowerCase();
      const sourceText = String(plan.proposal.text || plan.proposal.summary || plan.answer || "");
      if (format.includes("table") && !plan.proposal.table && !plan.proposal.rows) {
        const generated = wfGenerateDraftTableFromText(sourceText);
        if (generated && generated.rows && generated.rows.length) plan.proposal.table = generated;
      }
      if ((format.includes("flow") || format.includes("step")) && !plan.proposal.flow && !plan.proposal.steps && !plan.proposal.process) {
        const generated = wfGenerateDraftFlowFromText(sourceText);
        if (generated && generated.nodes && generated.nodes.length) plan.proposal.steps = generated.nodes;
      }
    }
    ollamaState.messages.push({
      id: "ai-" + Date.now().toString(36) + "-a",
      role: "assistant",
      content: String(plan.answer || plan.answerText || fallback.answer).slice(0, 12000),
      meta: {
        decision: String(plan.decision || fallback.decision),
        matchedRefs: Array.isArray(plan.matchedRefs) ? plan.matchedRefs.slice(0, 5) : fallback.matchedRefs,
        questions: Array.isArray(plan.questions) ? plan.questions.slice(0, 3) : [],
        proposal: (plan.proposal && typeof plan.proposal === "object") ? plan.proposal : null,
        matches: matches.map((r) => ({ ref: r.card.ref, title: r.card.title, score: r.score })),
        sourceQuery: text,
        model: data.model || aiCurrentModel(),
      },
    });
  } catch (error) {
    ollamaState.messages.push({
      id: "ai-" + Date.now().toString(36) + "-e",
      role: "assistant",
      content: "Local AI could not answer: " + (error && error.message ? error.message : String(error)) + " Start Ollama with 'ollama serve', pull a model, then press Refresh.",
      meta: { error: true, decision: "error", matchedRefs: [], questions: [], proposal: null, sourceQuery: text },
    });
    showToast("Local AI unavailable. Check Ollama status above.");
  } finally {
    ollamaState.busy = false;
    aiRenderChat();
    aiSaveChatHistory();
  }
}

function aiResolveHierarchyPath(label) {
  const parts = String(label || "").split(/\s*\/\s*/).map((p) => KnowledgeSearch.normalize(p)).filter((p) => p && p !== "knowledge hub");
  let node = hierarchy;
  const resolved = [];
  let matched = 0;
  for (const part of parts) {
    const child = (node.children || []).find((c) => KnowledgeSearch.normalize(c.name) === part);
    if (!child) break;
    node = child;
    resolved.push({ id: child.id, name: child.name });
    matched += 1;
  }
  resolved.unresolvedParts = parts.slice(matched);
  return resolved;
}

function aiNormalizeTable(table) {
  if (!table || typeof table !== "object") return null;
  let columns = Array.isArray(table.columns) ? table.columns.map((c) => String(c || "").trim()).filter(Boolean) : [];
  let rows = Array.isArray(table.rows) ? table.rows : (Array.isArray(table.data) ? table.data : []);
  if (!rows.length && typeof table.text === "string") rows = table.text.split(/\n+/).map((line) => [line.trim()]);
  if (!columns.length && rows.length) columns = (Array.isArray(rows[0]) ? rows[0] : Object.keys(rows[0] || {})).map((_, i) => "Column " + (i + 1));
  if (!columns.length) columns = ["Item", "Details"];
  rows = rows.filter((row) => !(Array.isArray(row) && row.every((cell) => /^:?-{2,}:?$/.test(String(cell || "").trim()))));
  columns = columns.slice(0, 12).map((c, i) => c || ("Column " + (i + 1)));
  rows = rows.slice(0, 30).map((row) => {
    if (Array.isArray(row)) return columns.map((_, i) => String(row[i] == null ? "" : row[i]));
    if (row && typeof row === "object") return columns.map((_, i) => String((Object.values(row)[i]) == null ? "" : Object.values(row)[i]));
    return columns.map((_, i) => i === 0 ? String(row || "") : "");
  });
  return { id: workflowUuid(), title: String(table.title || "Proposed table").slice(0, 140), columns, rows };
}

function aiNormalizeFlow(flow) {
  if (Array.isArray(flow)) flow = { steps: flow };
  if (!flow || typeof flow !== "object") return null;
  let rawNodes = Array.isArray(flow.nodes) ? flow.nodes : [];
  if (!rawNodes.length && Array.isArray(flow.steps)) rawNodes = flow.steps.map((s) => (typeof s === "string" ? { title: s } : s));
  if (!rawNodes.length && Array.isArray(flow.path)) rawNodes = flow.path;
  if (!rawNodes.length && typeof flow.text === "string") rawNodes = flow.text.split(/\n+/).map((line) => ({ title: line.trim() })).filter((n) => n.title);
  rawNodes = rawNodes.slice(0, 20).filter((n) => n && typeof n === "object");
  if (!rawNodes.length) return null;
  const usedIds = new Set();
  const nodes = rawNodes.map((n, i) => {
    let id = String(n.id || n.nodeId || ("n" + (i + 1))).replace(/[^a-zA-Z0-9_-]/g, "");
    if (!id || usedIds.has(id)) id = "n" + (i + 1) + "-" + Date.now().toString(36).slice(-3);
    usedIds.add(id);
    const primary = n.title || n.label || n.name || n.text || n.description || n.step || ("Step " + (i + 1));
    const title = String(primary).slice(0, 140);
    const isDecision = n.type === "decision" || n.decision === true || /\?\s*$/.test(title);
    const detail = primary === n.description ? (n.detail || "") : (n.detail || n.description || n.instructions || "");
    return { id, type: isDecision ? "decision" : "step", title: title.replace(/\?\s*$/, ""), detail: String(detail).slice(0, 600) };
  });
  let edges = [];
  if (Array.isArray(flow.edges)) {
    edges = flow.edges.map((e, i) => ({
      id: String(e.id || ("e" + (i + 1))),
      sourceNodeId: String(e.sourceNodeId || e.from || e.source || ""),
      targetNodeId: String(e.targetNodeId || e.to || e.target || ""),
      label: String(e.label || "").slice(0, 60),
    })).filter((e) => usedIds.has(e.sourceNodeId) && usedIds.has(e.targetNodeId));
  }
  if (!edges.length) {
    edges = nodes.slice(0, -1).map((n, i) => ({ id: "e" + (i + 1), sourceNodeId: n.id, targetNodeId: nodes[i + 1].id, label: "" }));
  }
  return { id: workflowUuid(), title: String(flow.title || "Proposed process flow").slice(0, 140), nodes, edges };
}

function aiApplyProposalToPc(pc, proposal, sourceQuery, part) {
  if (!pc || !proposal) return { text: false, table: false, flow: false };
  const wantsMeta = !part || part === "draft" || part === "meta" || part === "text" || part === "table" || part === "flow";
  const result = { text: false, table: false, flow: false };

  if (wantsMeta) {
    const title = String(proposal.title || "").trim();
    if (title && !String(pc.title || "").trim()) pc.title = title.slice(0, 160);
    const keywords = Array.isArray(proposal.keywords) ? proposal.keywords : [];
    pc.matchingTerms = Array.isArray(pc.matchingTerms) ? pc.matchingTerms.slice() : [];
    pc.keywordProvenance = pc.keywordProvenance || {};
    pc.proposedCardKeywords = Array.isArray(pc.proposedCardKeywords) ? pc.proposedCardKeywords.slice() : [];
    keywords.slice(0, 14).forEach((kw) => {
      const term = String(kw || "").trim();
      if (!term) return;
      if (!pc.matchingTerms.includes(term)) pc.matchingTerms.push(term);
      if (!pc.proposedCardKeywords.includes(term)) pc.proposedCardKeywords.push(term);
      if (!pc.keywordProvenance[term]) pc.keywordProvenance[term] = "MANUAL";
    });
    if (!pc.matchingTerms.length && sourceQuery) {
      KnowledgeSearch.tokens(sourceQuery).slice(0, 10).forEach((term) => {
        pc.matchingTerms.push(term);
        pc.keywordProvenance[term] = "MANUAL";
      });
    }
    const pathHint = String(proposal.pathHint || proposal.suggestedPathHint || "").trim();
    if (pathHint) {
      const resolved = aiResolveHierarchyPath(pathHint);
      const unresolved = resolved.unresolvedParts || [];
      if (resolved.length) pc.hierarchyPath = resolved.filter((n) => n && n.id);
      pc.hierarchyPathLabel = unresolved.length ? pathHint : resolved.map((n) => n.name).join(" / ");
      if (unresolved.length || !resolved.length) {
        const note = "AI suggested location: " + pathHint + ". This exact location does not exist yet; confirm whether a new location is needed.";
        pc.noteToManager = pc.noteToManager ? (pc.noteToManager + "\n" + note) : note;
      }
    }
    pc.setupStatus = pc.title && (pc.hierarchyPath || []).length ? "ready" : (pc.title ? "needs-hierarchy" : "needs-title");
  }

  if (!part || part === "text" || part === "draft") {
    const content = String(proposal.summary || proposal.text || "").trim();
    if (content) {
      pc.textSections = [{ id: workflowUuid(), heading: "Summary", content: content.slice(0, 12000), order: 0, primary: true }];
      result.text = true;
    }
  }
  if (!part || part === "table" || part === "draft") {
    const table = aiNormalizeTable(proposal.table || (Array.isArray(proposal.rows) ? { rows: proposal.rows, columns: proposal.columns } : null));
    if (table) {
      pc.tables = [table];
      pc.table = table;
      result.table = true;
    }
  }
  if (!part || part === "flow" || part === "draft") {
    const flow = aiNormalizeFlow(proposal.flow || proposal.steps || proposal.process || null);
    if (flow) {
      pc.flows = [flow];
      pc.flow = flow;
      result.flow = true;
    }
  }
  return result;
}

function aiStartAiDraft(proposal, sourceQuery, part) {
  setWorkspaceAgent();
  openAgentWorkflow("new", null);
  const batch = wfBatch();
  if (!batch) return;
  let pc = wfCurrentCard();
  if (!pc) {
    pc = createEmptyProposedCard();
    batch.proposedCards.push(pc);
    wfSelectCardIndex(0);
  }
  if (!proposal || typeof proposal !== "object") proposal = { title: aiTitleFromQuery(sourceQuery), keywords: KnowledgeSearch.tokens(sourceQuery || "").slice(0, 10) };
  const applied = aiApplyProposalToPc(pc, proposal, sourceQuery, part || null);
  wfMarkUnsaved(batch);
  wfState.step = (applied.text || applied.table || applied.flow) ? "build" : "setup";
  renderAgentWorkflow();
  showToast("AI draft prepared. Review the details before submitting for Manager approval.");
}

function aiTitleFromQuery(query) {
  const clean = String(query || "").replace(/^(please\s+)?(find|create|make|draft|show|i need)\s+/i, "").replace(/[?.!]+$/, "").trim();
  return clean ? clean.charAt(0).toUpperCase() + clean.slice(1).slice(0, 120) : "New knowledge card";
}

function aiApplyAiPart(index, part) {
  const message = ollamaState.messages[Number(index)];
  const proposal = (message && message.meta && message.meta.proposal) || null;
  const sourceQuery = (message && message.meta && message.meta.sourceQuery) || aiPreviousUserText(Number(index));
  const createVisible = $("#createState") && !$("#createState").hidden && wfState && wfState.mode === "create" && wfState.draft && wfState.draft.type === "NEW_CARD";
  if (createVisible) {
    const pc = wfCurrentCard() || (() => { const created = createEmptyProposedCard(); wfBatch().proposedCards.push(created); wfSelectCardIndex(0); return created; })();
    const applied = aiApplyProposalToPc(pc, proposal || { title: aiTitleFromQuery(sourceQuery) }, sourceQuery, part);
    wfMarkUnsaved();
    wfState.step = "build";
    renderAgentWorkflow();
    showToast("Applied AI " + (part === "flow" ? "steps" : part) + " to the open draft.");
    return;
  }
  aiStartAiDraft(proposal, sourceQuery, part);
}

function aiOpenCardByRef(ref, origin) {
  const card = cards.find((c) => String(c.ref || "").toUpperCase() === String(ref || "").toUpperCase());
  if (!card) { showToast("Card " + ref + " is not in this local prototype."); return; }
  setWorkspaceAgent();
  activateView("home");
  if (typeof closeExpandedOrbit === "function") closeExpandedOrbit();
  cardOrigin = origin || "ai";
  renderKnowledgeCard(card, null);
  $("#orbitState").hidden = true;
  $("#orbitCardList").hidden = true;
  $("#resultsState").hidden = true;
  $("#cardState").hidden = false;
  $("#orbitControlBar").hidden = false;
  $("#orbitPager").hidden = true;
  updateCardBackControls();
}

function aiHandleChatAction(event) {
  const open = event.target.closest("[data-ai-open]");
  if (open) { aiOpenCardByRef(open.dataset.aiOpen, "ai"); return; }
  const apply = event.target.closest("[data-ai-apply]");
  if (!apply) return;
  const index = Number(apply.dataset.aiIndex || "0");
  const message = ollamaState.messages[index];
  if (!message) return;
  if (apply.dataset.aiApply === "draft") {
    const proposal = (message.meta && message.meta.proposal) || null;
    aiStartAiDraft(proposal, (message.meta && message.meta.sourceQuery) || aiPreviousUserText(index), null);
  } else {
    aiApplyAiPart(index, apply.dataset.aiApply);
  }
}

function openAiAssistantView() {
  setWorkspaceAgent();
  if (!ollamaState.messages.length) aiLoadChatHistory();
  aiRenderChat();
  aiRenderContext("");
  if (!ollamaState.statusChecked) aiRefreshStatus();
  const input = $("#aiChatInput");
  if (input) setTimeout(() => input.focus(), 0);
}

function aiSetVoiceStatus(text) {
  const el = $("#aiVoiceStatus");
  if (!el) return;
  el.hidden = false;
  el.textContent = text;
}

function startAiVoiceInput() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const button = $("#aiMicBtn");
  if (!SR) {
    aiSetVoiceStatus("Speech input is not supported in this browser. Use Chrome/Edge or type your request.");
    return;
  }
  if (ollamaState.listening && ollamaState.recognition) {
    try { ollamaState.recognition.stop(); } catch (e) {}
    return;
  }
  const rec = new SR();
  ollamaState.recognition = rec;
  rec.lang = "en-US";
  rec.interimResults = true;
  rec.continuous = false;
  let finalText = "";
  ollamaState.listening = true;
  if (button) button.textContent = "⏺ Listening";
  aiSetVoiceStatus("Listening… speak your request. Press the mic again to stop.");
  rec.onresult = (event) => {
    let interim = "";
    for (let i = event.resultIndex; i < event.results.length; i++) {
      const transcript = event.results[i][0].transcript;
      if (event.results[i].isFinal) finalText += transcript + " ";
      else interim += transcript;
    }
    const input = $("#aiChatInput");
    if (input) input.value = (finalText + interim).trim();
  };
  rec.onerror = (event) => {
    ollamaState.listening = false;
    if (button) button.textContent = "🎤 Speak";
    aiSetVoiceStatus("Microphone error: " + (event.error || "unknown") + ". Check browser permission or type instead.");
  };
  rec.onend = () => {
    const wasListening = ollamaState.listening;
    ollamaState.listening = false;
    if (button) button.textContent = "🎤 Speak";
    const input = $("#aiChatInput");
    const value = input ? input.value.trim() : "";
    if (value && wasListening) {
      aiSetVoiceStatus("Voice captured. Asking local AI…");
      aiSendMessage(value);
    } else if (wasListening) {
      aiSetVoiceStatus("No speech detected. Try again or type your request.");
    }
  };
  try { rec.start(); } catch (e) {
    ollamaState.listening = false;
    if (button) button.textContent = "🎤 Speak";
    aiSetVoiceStatus("Could not start the microphone. Allow mic access and try again.");
  }
}

document.addEventListener("DOMContentLoaded", () => {
  aiLoadChatHistory();
  const assistantButton = $("#aiAssistantBtn");
  if (assistantButton) assistantButton.addEventListener("click", () => activateView("ai"));
  const refresh = $("#aiRefreshBtn");
  if (refresh) refresh.addEventListener("click", aiRefreshStatus);
  const modelSelect = $("#aiModelSelect");
  if (modelSelect) modelSelect.addEventListener("change", () => {
    ollamaState.model = modelSelect.value;
    aiSafeSet(OLLAMA_MODEL_KEY, modelSelect.value);
  });
  const form = $("#aiChatForm");
  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("#aiChatInput");
    if (!input) return;
    aiSendMessage(input.value);
  });
  const clear = $("#aiClearBtn");
  if (clear) clear.addEventListener("click", () => {
    ollamaState.messages = [aiWelcomeMessage()];
    aiSaveChatHistory();
    aiRenderChat();
    showToast("Local AI chat cleared.");
  });
  const mic = $("#aiMicBtn");
  if (mic) mic.addEventListener("click", startAiVoiceInput);
  const log = $("#aiChatLog");
  if (log) log.addEventListener("click", aiHandleChatAction);
  $$("[data-ai-prompt]").forEach((button) => button.addEventListener("click", () => {
    const input = $("#aiChatInput");
    if (input) { input.value = button.dataset.aiPrompt || ""; input.focus(); }
  }));
});
