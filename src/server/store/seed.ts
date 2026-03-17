import { hashPassword } from "@/lib/password";
import type { AppDatabase } from "@/lib/types";

function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

function hoursFromNow(hours: number): string {
  return new Date(Date.now() + hours * 60 * 60 * 1000).toISOString();
}

export async function buildSeedDatabase(): Promise<AppDatabase> {
  const demoPassword = hashPassword("demo1234");

  return {
    organization: {
      id: "org_sunset",
      name: "Sunset Motors Raleigh",
      city: "Raleigh",
      state: "NC",
      timezone: "America/New_York",
      website: "https://sunsetmotors.example",
      phone: "(919) 555-0118",
      setupCompleted: false,
      preferredContactDisclosure:
        "By providing your number, you agree to receive dealership follow-up texts. Reply STOP to opt out.",
      businessHours: [
        "Mon-Fri 9:00 AM-7:00 PM",
        "Sat 10:00 AM-6:00 PM",
        "Sun Closed"
      ],
      dailyDigestRecipients: ["owner@sunsetmotors.test"]
    },
    users: [
      {
        id: "user_owner",
        name: "Danny Flores",
        email: "owner@sunsetmotors.test",
        role: "owner",
        title: "Dealer Owner",
        initials: "DF",
        passwordHash: demoPassword,
        phone: "(919) 555-0101"
      },
      {
        id: "user_manager",
        name: "Maria Brooks",
        email: "manager@sunsetmotors.test",
        role: "manager",
        title: "Sales Manager",
        initials: "MB",
        passwordHash: demoPassword,
        phone: "(919) 555-0102"
      },
      {
        id: "user_rep",
        name: "Marcus Lee",
        email: "rep@sunsetmotors.test",
        role: "rep",
        title: "Sales Rep",
        initials: "ML",
        passwordHash: demoPassword,
        phone: "(919) 555-0103"
      }
    ],
    vehicles: [
      {
        id: "veh_accord",
        stockNumber: "SM214",
        vin: "1HGCV1F37MA123456",
        year: 2021,
        make: "Honda",
        model: "Accord",
        trim: "Sport",
        bodyStyle: "Sedan",
        price: 23950,
        mileage: 42110,
        status: "available",
        color: "Modern Steel"
      },
      {
        id: "veh_crv",
        stockNumber: "SM198",
        vin: "2HKRW2H86KH654321",
        year: 2019,
        make: "Honda",
        model: "CR-V",
        trim: "EX",
        bodyStyle: "SUV",
        price: 21400,
        mileage: 58340,
        status: "available",
        color: "Lunar Silver"
      },
      {
        id: "veh_camry",
        stockNumber: "SM231",
        vin: "4T1G11AK9NU111222",
        year: 2022,
        make: "Toyota",
        model: "Camry",
        trim: "SE",
        bodyStyle: "Sedan",
        price: 26800,
        mileage: 27890,
        status: "available",
        color: "Celestial Silver"
      },
      {
        id: "veh_f150",
        stockNumber: "SM204",
        vin: "1FTEW1EP5LFA11223",
        year: 2020,
        make: "Ford",
        model: "F-150",
        trim: "XLT",
        bodyStyle: "Truck",
        price: 31990,
        mileage: 61550,
        status: "hold",
        color: "Oxford White"
      }
    ],
    leads: [
      {
        id: "lead_james",
        name: "James Carter",
        phone: "(919) 555-0164",
        email: "james.carter@example.com",
        status: "hot",
        source: "web_chat",
        assignedUserId: "user_rep",
        vehicleId: "veh_accord",
        createdAt: hoursAgo(10),
        updatedAt: hoursAgo(1),
        lastInboundAt: hoursAgo(1),
        nextActionAt: hoursFromNow(1),
        tags: ["after_hours", "pricing"],
        intentSummary: "Asked about the 2021 Accord, wants to visit this weekend, asked about out-the-door pricing.",
        lastChannel: "web_chat",
        aiPausedUntil: null,
        consent: {
          smsOptIn: true,
          smsOptInAt: hoursAgo(9),
          source: "web_chat"
        }
      },
      {
        id: "lead_mia",
        name: "Mia Thompson",
        phone: "(919) 555-0188",
        email: "mia@example.com",
        status: "appointment_set",
        source: "sms",
        assignedUserId: "user_manager",
        vehicleId: "veh_crv",
        createdAt: hoursAgo(18),
        updatedAt: hoursAgo(2),
        lastInboundAt: hoursAgo(2),
        nextActionAt: hoursFromNow(16),
        tags: ["appointment", "trade_in"],
        intentSummary: "Confirmed tomorrow test drive and mentioned a trade-in.",
        lastChannel: "sms",
        aiPausedUntil: null,
        consent: {
          smsOptIn: true,
          smsOptInAt: hoursAgo(18),
          source: "manual"
        }
      },
      {
        id: "lead_sarah",
        name: "Sarah Kim",
        phone: "(919) 555-0171",
        email: "sarah.kim@example.com",
        status: "awaiting_customer",
        source: "email",
        assignedUserId: "user_rep",
        vehicleId: "veh_camry",
        createdAt: hoursAgo(30),
        updatedAt: hoursAgo(14),
        lastInboundAt: hoursAgo(14),
        nextActionAt: hoursAgo(2),
        tags: ["overdue"],
        intentSummary: "Asked if the Camry is still available and has not received a same-day follow-up.",
        lastChannel: "email",
        aiPausedUntil: null,
        consent: {
          smsOptIn: false,
          smsOptInAt: null,
          source: "email"
        }
      },
      {
        id: "lead_daniel",
        name: "Daniel Perez",
        phone: "(919) 555-0177",
        email: "daniel.p@example.com",
        status: "nurture",
        source: "marketplace",
        assignedUserId: "user_manager",
        vehicleId: "veh_f150",
        createdAt: hoursAgo(70),
        updatedAt: hoursAgo(28),
        lastInboundAt: hoursAgo(28),
        nextActionAt: hoursFromNow(6),
        tags: ["marketplace", "cold"],
        intentSummary: "Interested in trucks under $35k and asked to be notified if financing options improve.",
        lastChannel: "sms",
        aiPausedUntil: null,
        consent: {
          smsOptIn: true,
          smsOptInAt: hoursAgo(68),
          source: "marketplace"
        }
      }
    ],
    conversations: [
      {
        id: "conv_james",
        leadId: "lead_james",
        summary: "Hot lead from after-hours web chat about the Accord.",
        messages: [
          {
            id: "msg_james_1",
            conversationId: "conv_james",
            channel: "web_chat",
            authorType: "customer",
            authorName: "James Carter",
            body: "Hey, is the 2021 Accord Sport still available? Could I come by Saturday?",
            createdAt: hoursAgo(10),
            deliveredAt: hoursAgo(10)
          },
          {
            id: "msg_james_2",
            conversationId: "conv_james",
            channel: "web_chat",
            authorType: "ai",
            authorName: "Deal AI Assistant",
            body: "Yes, it is currently available. I can help you line up a visit and share next steps.",
            createdAt: hoursAgo(10),
            deliveredAt: hoursAgo(10)
          },
          {
            id: "msg_james_3",
            conversationId: "conv_james",
            channel: "web_chat",
            authorType: "customer",
            authorName: "James Carter",
            body: "What would the out-the-door number look like if I wanted to move quickly?",
            createdAt: hoursAgo(1),
            deliveredAt: hoursAgo(1)
          }
        ]
      },
      {
        id: "conv_mia",
        leadId: "lead_mia",
        summary: "Appointment set by text for the CR-V.",
        messages: [
          {
            id: "msg_mia_1",
            conversationId: "conv_mia",
            channel: "sms",
            authorType: "customer",
            authorName: "Mia Thompson",
            body: "Tomorrow at 11 works. I also have a 2016 Elantra to trade.",
            createdAt: hoursAgo(2),
            deliveredAt: hoursAgo(2)
          },
          {
            id: "msg_mia_2",
            conversationId: "conv_mia",
            channel: "sms",
            authorType: "user",
            authorName: "Maria Brooks",
            body: "Perfect. We will have the CR-V ready out front and can take a quick look at your trade when you arrive.",
            createdAt: hoursAgo(2),
            deliveredAt: hoursAgo(2)
          }
        ]
      },
      {
        id: "conv_sarah",
        leadId: "lead_sarah",
        summary: "Email lead at risk because follow-up is overdue.",
        messages: [
          {
            id: "msg_sarah_1",
            conversationId: "conv_sarah",
            channel: "email",
            authorType: "customer",
            authorName: "Sarah Kim",
            body: "Can you confirm the 2022 Camry SE is still there and if it has a clean title?",
            createdAt: hoursAgo(14),
            deliveredAt: hoursAgo(14)
          }
        ]
      },
      {
        id: "conv_daniel",
        leadId: "lead_daniel",
        summary: "Marketplace lead in nurture with financing questions.",
        messages: [
          {
            id: "msg_daniel_1",
            conversationId: "conv_daniel",
            channel: "sms",
            authorType: "customer",
            authorName: "Daniel Perez",
            body: "I like the F-150. Let me know if you have something similar and what financing usually looks like.",
            createdAt: hoursAgo(28),
            deliveredAt: hoursAgo(28)
          },
          {
            id: "msg_daniel_2",
            conversationId: "conv_daniel",
            channel: "sms",
            authorType: "ai",
            authorName: "Deal AI Assistant",
            body: "I can keep an eye out for similar trucks and help you set up a quick conversation with the team.",
            createdAt: hoursAgo(28),
            deliveredAt: hoursAgo(28)
          }
        ]
      }
    ],
    tasks: [
      {
        id: "task_james",
        leadId: "lead_james",
        title: "Manager review required before pricing reply",
        type: "handoff",
        status: "open",
        dueAt: hoursFromNow(1),
        ownerUserId: "user_manager"
      },
      {
        id: "task_sarah",
        leadId: "lead_sarah",
        title: "Send same-day availability follow-up",
        type: "follow_up",
        status: "open",
        dueAt: hoursAgo(2),
        ownerUserId: "user_rep"
      },
      {
        id: "task_mia",
        leadId: "lead_mia",
        title: "Prepare vehicle and trade-in intake for appointment",
        type: "appointment",
        status: "open",
        dueAt: hoursFromNow(15),
        ownerUserId: "user_manager"
      }
    ],
    auditEvents: [
      {
        id: "audit_1",
        action: "lead.captured",
        actorType: "ai",
        actorId: "system_ai",
        actorName: "Deal AI Assistant",
        subjectType: "lead",
        subjectId: "lead_james",
        detail: "Captured after-hours website lead and logged SMS consent.",
        createdAt: hoursAgo(10)
      },
      {
        id: "audit_2",
        action: "message.sent",
        actorType: "user",
        actorId: "user_manager",
        actorName: "Maria Brooks",
        subjectType: "message",
        subjectId: "msg_mia_2",
        detail: "Sent appointment confirmation over SMS.",
        createdAt: hoursAgo(2)
      },
      {
        id: "audit_3",
        action: "lead.flagged",
        actorType: "system",
        actorId: "system_scheduler",
        actorName: "System",
        subjectType: "lead",
        subjectId: "lead_sarah",
        detail: "Marked lead as follow-up overdue.",
        createdAt: hoursAgo(2)
      }
    ]
  };
}
