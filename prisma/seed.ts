/**
 * Dev/test seed for Lance Orbit — `npm run db:seed`
 *
 * Wipes the domain tables (clients, projects, budgets, milestones, updates,
 * messages, invoices, payments) and rebuilds one coherent, cross-linked dataset.
 * Auth tables (user / session / account / verification) are NEVER touched —
 * every client and project is attached to a real user already in the database.
 *
 * Everything is derived from the CLIENT specs below, so relations hold by
 * construction: a payment's project always matches its invoice's project, an
 * invoice never exceeds its project budget, paid totals never exceed what was
 * invoiced, and no COMPLETED payment or message is dated in the future. The
 * asserts below are the check — they fail loudly if an edit breaks coherence.
 *
 * All dates are relative to today, so the dataset stays plausible whenever you
 * run it. `daysAfterStart` is relative to the project's own start date.
 */
import "dotenv/config";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import {
  PrismaClient,
  type PaymentMethod,
  type PaymentStatus,
} from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const DAY = 86_400_000;
const NOW = Date.now();

/** Date `offsetDays` from today (negative = past), at 10:00 local. */
function when(offsetDays: number, hour = 10) {
  const d = new Date(NOW + offsetDays * DAY);
  d.setHours(hour, Math.abs(offsetDays * 7) % 60, 0, 0);
  return d;
}

/** [daysAfterStart, title, description] */
type UpdateSpec = [number, string, string];
/** [daysAfterStart, title, description, pinned?] */
type MessageSpec = [number, string, string, boolean?];

type PaymentSpec = {
  /** % of the invoice this payment covers. */
  pct: number;
  status: PaymentStatus;
  /** Days after the invoice was issued: paid on, or date of the attempt. */
  afterIssue: number;
  note?: string;
};

type InvoiceSpec = {
  /** % of the project budget. Keep the sum per project <= 100. */
  pct: number;
  issuedAfterStart: number;
  dueIn: number;
  method: PaymentMethod;
  payments: PaymentSpec[];
};

type ProjectSpec = {
  name: string;
  description: string;
  /** Days from today; negative = already started. */
  start: number;
  deadline: number;
  total: number;
  paymentMethod: string;
  milestones: string[];
  /** How many of `milestones` are already done. */
  done: number;
  updates: UpdateSpec[];
  messages: MessageSpec[];
  invoices: InvoiceSpec[];
};

type ClientSpec = {
  name: string;
  email: string;
  currency: string;
  /** Days from today the client was onboarded. */
  since: number;
  projects: ProjectSpec[];
};

const CLIENTS: ClientSpec[] = [
  {
    name: "Northwind Digital",
    email: "ops@northwind.digital",
    currency: "USD",
    since: -410,
    projects: [
      {
        name: "Marketing Site Rebuild",
        description:
          "Full rebuild of the corporate marketing site on a headless CMS, including the careers and pricing sections.",
        start: -320,
        deadline: -230,
        total: 18000,
        paymentMethod: "BANK_TRANSFER",
        milestones: [
          "Discovery & sitemap",
          "Wireframes",
          "Visual design",
          "Frontend build",
          "CMS handover & launch",
        ],
        done: 5,
        updates: [
          [10, "Sitemap approved", "Northwind signed off on the 14-page sitemap; wireframes start Monday."],
          [46, "Design phase complete", "All desktop and mobile screens delivered in Figma; the build kicks off this week."],
          [88, "Site is live", "DNS cut over at 08:40. Redirects verified and the old site is fully retired."],
        ],
        messages: [
          [3, "Kickoff notes", "Recording and action items from the kickoff call are attached. Two open questions on the careers page remain.", true],
          [21, "Copy for the pricing page?", "We still need the final pricing copy from your side before Friday to keep the build on schedule."],
          [84, "Launch checklist", "Analytics, sitemap.xml and the 404 page are all verified. Nothing outstanding from our end."],
        ],
        invoices: [
          {
            pct: 40,
            issuedAfterStart: 14,
            dueIn: 30,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 11, note: "Deposit, wire ref 44120" },
            ],
          },
          {
            pct: 60,
            issuedAfterStart: 235,
            dueIn: 30,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 18, note: "Final invoice, paid in full" },
            ],
          },
        ],
      },
      {
        name: "Customer Portal MVP",
        description:
          "Self-service portal where Northwind customers manage subscriptions, invoices and support tickets.",
        start: -95,
        deadline: 40,
        total: 42000,
        paymentMethod: "BANK_TRANSFER",
        milestones: [
          "Auth & account model",
          "Subscription overview",
          "Invoice history",
          "Support ticketing",
          "Admin back office",
          "UAT & release",
        ],
        done: 4,
        updates: [
          [12, "Auth shipped to staging", "Sign-up, login and password reset are on staging for review. SSO comes after UAT."],
          [48, "Invoice history delivered", "Customers can now download the last 24 months of invoices as PDF."],
          [74, "Ticketing in review", "Support ticketing is code-complete; we are working through your review comments now."],
        ],
        messages: [
          [5, "Staging credentials", "Staging is at portal-staging.northwind.digital. Test accounts were shared with your team on Slack.", true],
          [30, "SSO priority", "Can we pull SSO forward into the MVP? It would save our support team a lot of manual resets."],
          [33, "SSO is a phase two item", "It is scoped for phase two so we do not risk the UAT date. Happy to quote it separately."],
          [80, "UAT window", "We have booked the week of the 8th for UAT — please keep two reviewers available."],
        ],
        invoices: [
          {
            pct: 30,
            issuedAfterStart: 10,
            dueIn: 21,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 6, note: "Project deposit" },
            ],
          },
          // Second milestone invoice: issued 13 days ago, still inside terms.
          { pct: 30, issuedAfterStart: 82, dueIn: 20, method: "BANK_TRANSFER", payments: [] },
        ],
      },
    ],
  },
  {
    name: "Bright Harbor Coffee",
    email: "hello@brightharbor.coffee",
    currency: "USD",
    since: -215,
    projects: [
      {
        name: "Online Storefront",
        description:
          "Subscription coffee storefront with recurring billing, roast scheduling and a wholesale price list.",
        start: -180,
        deadline: 25,
        total: 26000,
        paymentMethod: "CREDIT_CARD",
        milestones: [
          "Product catalogue",
          "Subscription billing",
          "Roast scheduling",
          "Wholesale portal",
          "Payment reconciliation",
        ],
        done: 3,
        updates: [
          [20, "Catalogue imported", "All 42 SKUs are in with photography and tasting notes."],
          [96, "Recurring billing live in sandbox", "Monthly and fortnightly cadences both work; dunning emails are next."],
          [140, "Roast scheduling done", "Cut-off times per roast day are configurable from the admin."],
        ],
        messages: [
          [10, "Bank feed question", "Our bookkeeper asks whether the reconciliation report can be exported as CSV.", true],
          [118, "CSV export added", "The reconciliation report now exports to CSV — it is on staging for you to try."],
          [138, "Invoice two is past due", "Friendly nudge: invoice #2 went past its due date last week. Let us know if anything is stuck."],
        ],
        invoices: [
          {
            pct: 35,
            issuedAfterStart: 12,
            dueIn: 14,
            method: "CREDIT_CARD",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 3, note: "Card payment, project deposit" },
            ],
          },
          // Long overdue, part paid: 40% of the invoice is still outstanding.
          {
            pct: 25,
            issuedAfterStart: 120,
            dueIn: 14,
            method: "CREDIT_CARD",
            payments: [
              {
                pct: 60,
                status: "COMPLETED",
                afterIssue: 30,
                note: "Partial payment while the bank feed is being verified",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Vertex Fabrication Labs",
    email: "pm@vertexlabs.io",
    currency: "EUR",
    since: -150,
    projects: [
      {
        name: "Inventory Dashboard",
        description:
          "Internal dashboard for sheet-metal stock levels, reorder alerts and supplier lead times.",
        start: -140,
        deadline: 60,
        total: 38000,
        paymentMethod: "BANK_TRANSFER",
        milestones: [
          "Stock schema & importer",
          "Stock level views",
          "Reorder alerts",
          "Supplier lead times",
          "Warehouse mobile view",
          "Rollout & training",
        ],
        done: 3,
        updates: [
          [16, "Importer running nightly", "The ERP export now imports automatically at 02:00 with a failure email on error."],
          [104, "Alerts tuned", "Reorder thresholds are per material and no longer spam the floor supervisors."],
        ],
        messages: [
          [22, "Warehouse scanner support", "Do the handheld scanners work with the mobile view? The warehouse team is asking.", true],
          [26, "Scanner compatibility", "Chrome on the Zebra devices is supported. We will validate on one device this week."],
          [98, "Lead time data", "We can only supply lead times as a spreadsheet for now — will that work?"],
        ],
        invoices: [
          {
            pct: 25,
            issuedAfterStart: 15,
            dueIn: 30,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 20, note: "Deposit received, SEPA ref VX-99341" },
            ],
          },
          { pct: 25, issuedAfterStart: 130, dueIn: 20, method: "BANK_TRANSFER", payments: [] },
        ],
      },
    ],
  },
  {
    name: "Lumen Health Group",
    email: "it@lumenhealth.org",
    currency: "USD",
    since: -175,
    projects: [
      {
        name: "Patient Intake Workflow",
        description:
          "Digital intake forms with e-signature, insurance capture and a clinician review queue.",
        start: -160,
        deadline: 90,
        total: 64000,
        paymentMethod: "BANK_TRANSFER",
        milestones: [
          "Intake form builder",
          "E-signature integration",
          "Insurance capture",
          "Clinician review queue",
          "Audit trail",
          "Compliance review",
          "Go-live at two clinics",
        ],
        done: 4,
        updates: [
          [18, "Form builder is usable", "Clinic staff can build and version their own intake forms without a release."],
          [86, "E-signature in sandbox", "Signature capture and consent PDFs are working in the vendor sandbox."],
          [124, "Audit trail spec agreed", "We agreed the retention period and export format with your compliance officer."],
        ],
        messages: [
          [8, "Compliance sign-off", "Nothing ships to production until the audit trail is signed off by compliance.", true],
          [60, "Audit retention period", "Compliance wants seven years of retention rather than five — does that change the estimate?"],
          [128, "Failed card payment", "Invoice #2 was declined twice by the card on file. We will pay by transfer instead."],
          [134, "Transfer details confirmed", "Bank details received; the transfer is scheduled for Thursday this week."],
        ],
        invoices: [
          {
            pct: 20,
            issuedAfterStart: 20,
            dueIn: 30,
            method: "CREDIT_CARD",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 9, note: "Kickoff deposit" },
            ],
          },
          // Declined card, then a bank transfer that has not cleared yet.
          {
            pct: 20,
            issuedAfterStart: 105,
            dueIn: 21,
            method: "CREDIT_CARD",
            payments: [
              { pct: 100, status: "FAILED", afterIssue: 22, note: "Card declined (insufficient funds)" },
              { pct: 100, status: "PENDING", afterIssue: 26, note: "Retry by bank transfer, awaiting remittance advice" },
            ],
          },
        ],
      },
      {
        name: "HIPAA Documentation Review",
        description:
          "Review and rewrite of the technical safeguards documentation ahead of the annual audit.",
        start: -60,
        deadline: -20,
        total: 7500,
        paymentMethod: "CASH",
        milestones: ["Gap analysis", "Policy rewrite", "Audit pack handover"],
        done: 3,
        updates: [
          [10, "Gap analysis delivered", "Eleven gaps found, four of them rated high and already fixed on your side."],
          [36, "Audit pack handed over", "Final documentation pack delivered to your compliance officer."],
        ],
        messages: [
          [38, "Sign-off received", "Compliance signed off on the rewritten policies. Invoice settled in the office.", true],
          [42, "Access log evidence", "We need one more month of access log evidence to close the last gap."],
        ],
        invoices: [
          {
            pct: 100,
            issuedAfterStart: 42,
            dueIn: 14,
            method: "CASH",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 5, note: "Paid in cash at the audit review meeting" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Atlas Freight Systems",
    email: "projects@atlasfreight.com",
    currency: "USD",
    since: -305,
    projects: [
      {
        name: "Fleet Tracking API",
        description:
          "Telematics ingestion and tracking API for 400 vehicles, with geofencing and a trip history endpoint.",
        start: -280,
        deadline: 120,
        total: 95000,
        paymentMethod: "BANK_TRANSFER",
        milestones: [
          "Device ingestion pipeline",
          "Live position API",
          "Geofencing",
          "Trip history",
          "Rate limiting & quotas",
          "Partner API keys",
          "Load testing",
          "Production rollout",
        ],
        done: 5,
        updates: [
          [26, "Ingestion at scale", "The pipeline holds 2,400 messages per second in load tests — well above the 400-vehicle target."],
          [110, "Geofencing released", "Depot and customer-site geofences now raise entry and exit events."],
          [188, "Quotas per partner", "Each partner key gets its own rate limit and a usage dashboard."],
          [248, "Load test results", "Sustained 48 hours at 3x projected traffic with no message loss."],
        ],
        messages: [
          [40, "Vehicle count update", "Our fleet grows to 520 vehicles in Q2. Does the current licensing cover that?", true],
          [70, "Quota change agreed", "We moved Atlas to the 600-vehicle tier; the new quota takes effect on the next billing cycle."],
          [122, "Refund processed", "The duplicate payment on invoice #2 was refunded — you should see it within five business days."],
          [128, "Rollout schedule", "Phase one covers the northern depots; the southern depots follow three weeks later."],
        ],
        invoices: [
          {
            pct: 20,
            issuedAfterStart: 18,
            dueIn: 30,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 12, note: "Deposit, wire ref AF-20981" },
            ],
          },
          // Paid twice by mistake; the duplicate was refunded the same week.
          {
            pct: 15,
            issuedAfterStart: 96,
            dueIn: 30,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 21, note: "Milestone 2 accepted" },
              { pct: 100, status: "REFUNDED", afterIssue: 24, note: "Duplicate transfer, refunded in full" },
            ],
          },
          // 16 days past due, nothing received yet.
          { pct: 15, issuedAfterStart: 246, dueIn: 18, method: "BANK_TRANSFER", payments: [] },
        ],
      },
      {
        name: "Driver Mobile App",
        description:
          "Driver-facing app for trip sheets, proof of delivery photos and offline capture.",
        start: -40,
        deadline: 200,
        total: 58000,
        paymentMethod: "BANK_TRANSFER",
        milestones: [
          "Trip sheet screens",
          "Offline capture",
          "Proof of delivery",
          "Pilot with 20 drivers",
        ],
        done: 1,
        updates: [
          [14, "Trip sheets prototyped", "Clickable prototype walkthrough with three drivers went well; two changes requested."],
        ],
        messages: [
          [4, "Pilot driver list", "Please send the list of 20 pilot drivers and their device models before the next sprint.", true],
          [30, "Android version floor", "Two pilot devices run Android 9. We will support Android 10 and above."],
        ],
        invoices: [
          {
            pct: 15,
            issuedAfterStart: 12,
            dueIn: 30,
            method: "BANK_TRANSFER",
            payments: [
              { pct: 100, status: "COMPLETED", afterIssue: 15, note: "Deposit received" },
            ],
          },
        ],
      },
    ],
  },
  {
    name: "Redwood Realty Partners",
    email: "m.osa@redwoodrealty.com",
    currency: "GBP",
    since: -45,
    projects: [
      {
        name: "Listings Scraper & CRM Sync",
        description:
          "Nightly scraper for three listing portals feeding a deduplicated CRM import.",
        start: -25,
        deadline: 65,
        total: 14500,
        paymentMethod: "MOBILE_MONEY",
        milestones: [
          "Portal connectors",
          "Deduplication rules",
          "CRM import",
          "Scheduling & monitoring",
        ],
        done: 1,
        updates: [
          [12, "First connector working", "The largest portal now scrapes 900 listings per night without being blocked."],
        ],
        messages: [
          [6, "Scraping terms", "Legal wants confirmation that the scraping respects each portal's robots policy.", true],
          [18, "Rate limits respected", "We throttle to one request per two seconds and honour robots.txt on all three portals."],
        ],
        // Still in discovery — the deposit invoice has not been raised yet.
        invoices: [],
      },
    ],
  },
];

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL! }),
});

async function main() {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to seed: NODE_ENV is production.");
  }

  // Owners are real users already in the database. Only if there are none do we
  // create a placeholder, so the seed also works on a brand new database.
  let owners = await prisma.user.findMany({
    select: { id: true, name: true },
    orderBy: { createdAt: "asc" },
  });
  if (owners.length === 0) {
    owners = [
      await prisma.user.create({
        data: {
          id: randomUUID(),
          name: "Demo Freelancer",
          email: "demo@lance-orbit.local",
          emailVerified: true,
        },
        select: { id: true, name: true },
      }),
    ];
    console.log("No users in the database — created a placeholder owner (demo@lance-orbit.local).");
  }
  console.log(`Attaching all data to: ${owners.map((o) => o.name).join(", ")}`);

  // Wipe domain data only, children first — none of these relations cascade.
  const wiped = await prisma.$transaction([
    prisma.payment.deleteMany(),
    prisma.invoice.deleteMany(),
    prisma.budget.deleteMany(),
    prisma.milestone.deleteMany(),
    prisma.message.deleteMany(),
    prisma.projectUpdate.deleteMany(),
    prisma.project.deleteMany(),
    prisma.client.deleteMany(),
  ]);
  console.log(`Cleared existing data: ${wiped.reduce((n, r) => n + r.count, 0)} rows.`);

  const totals = {
    clients: 0,
    projects: 0,
    budgets: 0,
    milestones: 0,
    updates: 0,
    messages: 0,
    invoices: 0,
    payments: 0,
  };

  for (const [ci, spec] of CLIENTS.entries()) {
    const owner = owners[ci % owners.length];
    const client = await prisma.client.create({
      data: {
        name: spec.name,
        email: spec.email,
        ownerId: owner.id,
        createdAt: when(spec.since),
      },
    });
    totals.clients++;

    for (const p of spec.projects) {
      const ageDays = -p.start; // days the project has been running
      const start = when(p.start);
      const startMs = start.getTime();
      const deadline = when(p.deadline);
      // Milestone planning only got as far as today, or the deadline if the
      // project already finished.
      const planEnd = Math.min(NOW, deadline.getTime());

      const label = `${spec.name} / ${p.name}`;
      assert.ok(p.done <= p.milestones.length, `${label}: more done milestones than defined`);
      assert.ok(
        p.invoices.reduce((n, i) => n + i.pct, 0) <= 100,
        `${label}: invoices exceed 100% of the budget`,
      );

      const project = await prisma.project.create({
        data: {
          name: p.name,
          description: p.description,
          ownerId: owner.id,
          clientId: client.id,
          createdAt: start,
        },
      });
      totals.projects++;

      await prisma.budget.create({
        data: {
          totalAmount: p.total,
          currency: spec.currency,
          paymentMethod: p.paymentMethod,
          projectId: project.id,
          createdAt: start,
        },
      });
      totals.budgets++;

      for (const [mi, title] of p.milestones.entries()) {
        const createdAt = new Date(
          startMs + ((mi + 1) / (p.milestones.length + 1)) * (planEnd - startMs),
        );
        const done = mi < p.done;
        await prisma.milestone.create({
          data: {
            title,
            description: done
              ? `${title} — delivered and accepted.`
              : `${title} — planned for this phase.`,
            done,
            projectId: project.id,
            createdAt,
            updatedAt: done
              ? new Date(Math.min(createdAt.getTime() + 14 * DAY, NOW))
              : createdAt,
          },
        });
        totals.milestones++;
      }

      for (const [days, title, description] of p.updates) {
        assert.ok(days <= ageDays, `${label}: update "${title}" is dated in the future`);
        const createdAt = when(p.start + days, 16);
        await prisma.projectUpdate.create({
          data: { title, description, projectId: project.id, createdAt, updatedAt: createdAt },
        });
        totals.updates++;
      }

      for (const [days, title, description, pinned] of p.messages) {
        assert.ok(days <= ageDays, `${label}: message "${title}" is dated in the future`);
        const createdAt = when(p.start + days, 9);
        await prisma.message.create({
          data: {
            title,
            description,
            pinned: pinned ?? false,
            projectId: project.id,
            createdAt,
            updatedAt: createdAt,
          },
        });
        totals.messages++;
      }

      for (const inv of p.invoices) {
        assert.ok(
          inv.issuedAfterStart <= ageDays,
          `${label}: invoice issued after today`,
        );
        // Only settled money counts — a failed attempt plus its retry may
        // legitimately cover the same invoice twice.
        assert.ok(
          inv.payments
            .filter((pay) => pay.status === "COMPLETED")
            .reduce((n, pay) => n + pay.pct, 0) <= 100,
          `${label}: more is paid than the invoice is worth`,
        );

        const amount = Math.round((p.total * inv.pct) / 100);
        const issued = when(p.start + inv.issuedAfterStart, 9);
        const invoice = await prisma.invoice.create({
          data: {
            amount,
            currency: spec.currency,
            issuedDate: issued,
            dueDate: new Date(issued.getTime() + inv.dueIn * DAY),
            clientId: client.id,
            projectId: project.id,
            paymentMethod: inv.method,
            createdAt: issued,
            updatedAt: issued,
          },
        });
        totals.invoices++;

        for (const pay of inv.payments) {
          const paidAt = new Date(issued.getTime() + pay.afterIssue * DAY);
          assert.ok(
            pay.status !== "COMPLETED" || paidAt.getTime() <= NOW,
            `${label}: a COMPLETED payment is dated in the future`,
          );
          await prisma.payment.create({
            data: {
              amount: Math.round((amount * pay.pct) / 100),
              currency: spec.currency,
              status: pay.status,
              note: pay.note,
              paidAt,
              projectId: project.id,
              invoiceId: invoice.id,
              createdAt: paidAt,
              updatedAt: paidAt,
            },
          });
          totals.payments++;
        }
      }
    }
  }

  // Coherence checks against what actually landed in the database.
  const mismatched = await prisma.$queryRaw<{ count: bigint }[]>`
    SELECT COUNT(*)::int AS count
    FROM "Payment" p
    JOIN "Invoice" i ON i.id = p."invoiceId"
    JOIN "Project" pr ON pr.id = p."projectId"
    WHERE i."projectId" <> p."projectId" OR i."clientId" <> pr."clientId"
  `;
  assert.equal(mismatched[0].count, 0, "a payment references an invoice from another project");

  const overBilled = await prisma.$queryRaw<{ count: bigint }[]>`
    SELECT COUNT(*)::int AS count
    FROM (SELECT "projectId", SUM(amount) AS billed FROM "Invoice" GROUP BY "projectId") b
    JOIN "Budget" bu ON bu."projectId" = b."projectId"
    WHERE b.billed > bu."totalAmount"
  `;
  assert.equal(overBilled[0].count, 0, "a project is invoiced for more than its budget");

  console.log("Seeded:", totals);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
