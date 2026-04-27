import { NextResponse } from "next/server";

type LeadPayload = {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  fleetSize?: string;
  city?: string;
  message?: string;
};

function normalize(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const body = (await request.json()) as LeadPayload;

  const lead = {
    name: normalize(body.name),
    company: normalize(body.company),
    email: normalize(body.email),
    phone: normalize(body.phone),
    fleetSize: normalize(body.fleetSize),
    city: normalize(body.city),
    message: normalize(body.message)
  };

  if (!lead.name || !lead.company || !lead.email || !lead.phone || !lead.fleetSize || !lead.city) {
    return NextResponse.json(
      { message: "Please complete all required fields before submitting." },
      { status: 400 }
    );
  }

  if (!isEmail(lead.email)) {
    return NextResponse.json(
      { message: "Please enter a valid work email address." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.LEAD_WEBHOOK_URL;

  if (webhookUrl) {
    const webhookResponse = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        source: "repyar-fleet-site",
        receivedAt: new Date().toISOString(),
        lead
      }),
      cache: "no-store"
    });

    if (!webhookResponse.ok) {
      return NextResponse.json(
        { message: "Your request could not be routed right now. Please try again." },
        { status: 502 }
      );
    }
  } else {
    console.info("REPYAR_LEAD_CAPTURE", lead);
  }

  return NextResponse.json({
    message: "Request received. The Repyar team can follow up from here."
  });
}
