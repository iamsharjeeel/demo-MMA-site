import { NextResponse } from "next/server";

type LeadBody = {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
  message?: string;
  formType?: string;
};

export async function POST(request: Request) {
  let body: LeadBody;

  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid JSON body." }, { status: 400 });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const phone = String(body.phone || "").trim();
  const interest = String(body.interest || "").trim();
  const message = String(body.message || "").trim();
  const formType = String(body.formType || "trial").trim();

  if (!name || !email || !interest) {
    return NextResponse.json(
      { ok: false, message: "Name, email, and interest are required." },
      { status: 400 },
    );
  }

  const payload = {
    name,
    email,
    phone,
    interest,
    message,
    formType,
    source: "demo-mma-site",
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.GHL_WEBHOOK_URL;

  if (!webhookUrl) {
    console.info(
      "[lead] GHL_WEBHOOK_URL is not configured. Demo success without forwarding.",
      payload,
    );
    return NextResponse.json({
      ok: true,
      demo: true,
      message:
        "Thanks! Your request was received. (Demo mode: webhook is not configured yet.)",
    });
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      console.error("[lead] webhook responded with", upstream.status);
      return NextResponse.json(
        { ok: false, message: "Unable to deliver your request right now." },
        { status: 502 },
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Thanks! Your request was received. We’ll follow up shortly.",
    });
  } catch (error) {
    console.error("[lead] webhook failed", error);
    return NextResponse.json(
      { ok: false, message: "Unable to deliver your request right now." },
      { status: 502 },
    );
  }
}
