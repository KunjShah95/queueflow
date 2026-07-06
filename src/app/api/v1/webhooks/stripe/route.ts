import type Stripe from "stripe"
import { NextResponse } from "next/server"
import { prisma } from "@/server/db/client"
import { logger } from "@/server/lib/logger"

export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json(
      { error: { code: "NOT_CONFIGURED", message: "Stripe is not configured" } },
      { status: 501 }
    )
  }

  const { default: StripeClient } = await import("stripe")
  const stripe = new StripeClient(process.env.STRIPE_SECRET_KEY)

  const body = await request.text()
  const signature = request.headers.get("stripe-signature") ?? ""

  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? ""
    )
  } catch (err) {
    logger.error({ err }, "Stripe webhook signature verification failed")
    return NextResponse.json(
      { error: { code: "INVALID_SIGNATURE", message: "Invalid signature" } },
      { status: 400 }
    )
  }

  try {
    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as Stripe.Checkout.Session
        if (session.mode === "subscription" && session.subscription) {
          await prisma.organization.update({
            where: { stripeCustomerId: session.customer as string },
            data: {
              stripeSubscriptionId: session.subscription as string,
              subscriptionStatus: "active",
            },
          })
        }
        break
      }

      case "customer.subscription.updated":
      case "customer.subscription.deleted": {
        const subscription = event.data.object as Stripe.Subscription
        const status = subscription.status === "active" ? "active"
          : subscription.status === "past_due" ? "past_due"
          : subscription.status === "canceled" ? "canceled"
          : "inactive"

        await prisma.organization.update({
          where: { stripeSubscriptionId: subscription.id },
          data: { subscriptionStatus: status },
        })
        break
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as Stripe.Invoice
        logger.warn(
          { invoiceId: invoice.id, customerId: invoice.customer },
          "Invoice payment failed"
        )
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    logger.error({ error, eventType: event.type }, "Stripe webhook handler failed")
    return NextResponse.json(
      { error: { code: "WEBHOOK_ERROR", message: "Webhook processing failed" } },
      { status: 500 }
    )
  }
}