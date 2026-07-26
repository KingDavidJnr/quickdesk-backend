import { getTransporter } from '../config/mail.js';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const sendSingleMail = async (recipient, { subject, html, senderName, senderEmail, replyTo }) => {
  const transporter = getTransporter();

  await transporter.sendMail({
    from: `"${senderName}" <${senderEmail}>`,
    replyTo,
    to: recipient.email,
    subject,
    html,
  });
};

export const processInBatches = async (recipients, mailOptions, batchSize, batchDelay, onBatchComplete) => {
  const results = { sent: 0, failed: 0, failedRecipients: [] };
  let processed = 0;

  for (let i = 0; i < recipients.length; i += batchSize) {
    const batch = recipients.slice(i, i + batchSize);

    for (const recipient of batch) {
      try {
        await sendSingleMail(recipient, mailOptions);
        results.sent++;
      } catch (error) {
        results.failed++;
        results.failedRecipients.push({ email: recipient.email, error: error.message });
      }
    }

    processed += batch.length;

    if (onBatchComplete) {
      onBatchComplete(processed, recipients.length, results);
    }

    if (i + batchSize < recipients.length) {
      await delay(batchDelay);
    }
  }

  return results;
};
