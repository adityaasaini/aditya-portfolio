import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactInputSchema } from "@/lib/validation";
import { sendBrevoNotificationEmail } from "@/lib/email";
import { getMemoryStore, isDatabaseDisabled } from "@/lib/memory-store";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please check your contact form inputs.",
          issues: parsed.error.issues,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = parsed.data;

    let savedId: number;
    if (isDatabaseDisabled()) {
      const store = getMemoryStore();
      savedId = store.nextMessageId++;
      store.messages.unshift({
        id: savedId,
        name,
        email,
        subject,
        message,
        isRead: false,
        createdAt: new Date(),
      });
    } else {
      const saved = await prisma.contactMessage.create({
        data: {
          name,
          email,
          subject,
          message,
          isRead: false,
        },
      });
      savedId = saved.id;
    }

    // Await Brevo email notification so Vercel serverless doesn't freeze before fetch completes
    await sendBrevoNotificationEmail({ name, email, subject, message });

    return NextResponse.json(
      {
        message: "Message sent successfully!",
        id: savedId,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact submission failed:", error);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again later." },
      { status: 500 }
    );
  }
}
