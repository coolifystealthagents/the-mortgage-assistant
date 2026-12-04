type HandoffExample = {
  title: string;
  request: string;
  action: string;
  handoff: string;
  routine: string;
  review: string;
};

export const handoffExamples: Readonly<Partial<Record<string, HandoffExample>>> = {
  "loan-file-coordination": {
    "title": "Two versions of the same statement",
    "request": "A borrower emails a revised statement after an earlier copy has already been indexed. Both files carry the same name, and the processor needs to know which version arrived when.",
    "action": "Keep both originals, record their receipt times, and link each one to the checklist entry. Flag the overlap for the processor without marking the document requirement complete.",
    "handoff": "The processor receives a dated index, direct links to both copies, and one open question about which version to use. Their decision can be recorded against the original request.",
    "routine": "At the end of the intake window, reconcile the incoming documents against the index and check that each outstanding request has an owner.",
    "review": "Review recurring naming conflicts with the processor and agree on a filing convention for the next intake batch."
  },
  "borrower-follow-up": {
    "title": "A reply answers only part of a request",
    "request": "A borrower responds to a reminder with one attachment and asks whether it will be enough. The file still shows another requested item outstanding.",
    "action": "Record the attachment and the borrower’s exact question. Use the approved follow-up wording for the outstanding item and send the question about acceptability to the loan owner.",
    "handoff": "The owner sees the original message, what was received, what remains open, and when the borrower was last contacted. The next reminder reflects the reply.",
    "routine": "Before the next outreach batch, reconcile recent responses and stop messages for borrowers whose contact preferences changed.",
    "review": "Look for repeated questions the approved templates leave unanswered and send them to the owner for a wording review."
  },
  "crm-pipeline-support": {
    "title": "The pipeline shows two different milestones",
    "request": "The CRM still shows a file in document collection, while a handoff note says it reached review. The two updates were entered by different people.",
    "action": "Trace both entries to their sources. Add the discrepancy to the cleanup queue with the date and owner of each update, then request confirmation before changing the milestone.",
    "handoff": "The pipeline owner receives a short reconciliation record. Once they confirm the stage, the assistant can apply the approved update and preserve its source.",
    "routine": "Check records changed since the previous pass for missing owners, overdue next actions, and unsupported stage changes.",
    "review": "Bring recurring mismatches to the CRM owner so field definitions and update permissions can be clarified."
  },
  "closing-coordination": {
    "title": "A signing time changes late in the day",
    "request": "The closing team sends a revised signing time while the borrower and settlement contact still have the previous appointment on their calendars.",
    "action": "Confirm the change with the designated owner, identify which notices need updating, and use the approved channel to distribute the confirmed schedule. Keep unsigned or unapproved instructions out of the notice.",
    "handoff": "The closing owner gets the updated calendar entry, a list of recipients who acknowledged it, and any outstanding confirmations before the signing window.",
    "routine": "Compare the next day’s scheduled closings against current confirmations and flag missing acknowledgments early.",
    "review": "Review which late changes created extra contact attempts and update the coordination checklist with the closing lead."
  },
  "real-estate-partner-support": {
    "title": "A partner asks for a file update",
    "request": "An agent asks whether a transaction is on track and requests details from the borrower’s file. The partner record identifies a contact but does not define what may be shared.",
    "action": "Check the approved contact and disclosure instructions, log the request, and route any question outside those instructions to the loan owner. Prepare only the authorized status wording.",
    "handoff": "The relationship owner sees the original request, the permitted response, and a dated follow-up task for anything that still needs authorization.",
    "routine": "Check partner requests for an assigned owner and an agreed response time before closing out the day’s queue.",
    "review": "Review unanswered requests by partner to spot missing contact permissions or stale ownership records."
  },
  "mortgage-marketing-support": {
    "title": "An approved post needs a last-minute edit",
    "request": "A scheduled campaign has approved creative, but a stakeholder sends a revised sentence after sign-off. The scheduled version and newest draft now differ.",
    "action": "Pause the affected item, retain the approved copy, and highlight the proposed change for the designated reviewer. Resume scheduling only after the owner confirms the final version.",
    "handoff": "The campaign owner receives the final asset, its approval record, and the revised publication time. The prior version remains traceable if questions come up later.",
    "routine": "Check scheduled placements against the approved asset and audience before releasing the next batch.",
    "review": "Compare published links with the campaign register and return missing approvals or broken destinations for correction."
  },
  "mortgage-appointment-coordination": {
    "title": "A meeting invitation lists the wrong time zone",
    "request": "A borrower confirms a time by email, but the calendar invitation displays a different local time. The loan officer’s availability also changed after the initial request.",
    "action": "Verify the intended time and available slot using the approved calendar, then send a corrected invitation through the authorized channel. Retire the superseded invitation to avoid duplicate reminders.",
    "handoff": "The loan officer receives one confirmed appointment with the time zone, contact channel, and any borrower question that needs preparation.",
    "routine": "Reconcile cancellations and reschedules before the reminder window so the borrower receives only the current appointment.",
    "review": "Review missed connections for patterns in time zones, reminder timing, or incomplete contact details."
  },
  "mortgage-post-closing-administration": {
    "title": "A trailing document arrives after the file handoff",
    "request": "A document arrives for a closed file whose checklist still shows an outstanding item. Its reference number matches, but its description differs from the checklist entry.",
    "action": "Log the receipt, retain the original, and link it to the open entry for review. Keep the item open until the authorized owner confirms the document meets the requirement.",
    "handoff": "The post-closing owner receives a source-linked receipt record, the remaining checklist items, and a clear place to record their disposition.",
    "routine": "Reconcile new receipts against outstanding trailing items and follow the approved escalation route for aging records.",
    "review": "Review recurring document-description mismatches with the file owner before changing how the checklist is maintained."
  }
};
