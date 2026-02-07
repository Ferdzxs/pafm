/**
 * Notification & Alert System integration.
 * Mandatory: email/SMS for status updates, reminders, approvals.
 */

export type NotificationChannel = "email" | "sms" | "in_app";

export interface SendNotificationParams {
  userId: string;
  channel: NotificationChannel;
  subject?: string;
  body: string;
  meta?: Record<string, unknown>;
}

/**
 * Send notification via configured channel(s).
 * Replace with actual integration (e.g. Supabase Edge Function, Twilio, SendGrid).
 */
export async function sendNotification(params: SendNotificationParams): Promise<void> {
  // TODO: call Notification Service API or Supabase function
  const { userId, channel, subject, body } = params;
  console.info("[Notification]", { userId, channel, subject, body });
}

/**
 * Queue notifications for state transitions (e.g. "Request approved", "Payment received").
 */
export async function notifyRequestStatusChange(
  requestType: string,
  requestId: string,
  userId: string,
  newStatus: string,
  message: string
): Promise<void> {
  await sendNotification({
    userId,
    channel: "in_app",
    subject: `${requestType} – ${newStatus}`,
    body: message,
    meta: { requestType, requestId, newStatus },
  });
}
