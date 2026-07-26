import { parseCSV } from './csv.service.js';
import { processInBatches } from '../utils/batchSender.js';
import { DEFAULT_BATCH_SIZE, DEFAULT_DELAY } from '../constants/index.js';

export const sendCampaign = async (file, { subject, html, senderName, senderEmail, replyTo, batchSize, delay }) => {
  const { recipients, skippedRecipients } = await parseCSV(file.buffer);

  const mailOptions = { subject, html, senderName, senderEmail, replyTo };
  const actualBatchSize = batchSize || DEFAULT_BATCH_SIZE;
  const actualDelay = delay || DEFAULT_DELAY;

  console.log(`Campaign started: ${recipients.length} valid recipients, ${skippedRecipients.length} skipped`);

  const deliveryResults = await processInBatches(
    recipients,
    mailOptions,
    actualBatchSize,
    actualDelay,
    (processed, total) => {
      console.log(`Progress: ${processed}/${total} processed, ${deliveryResults.sent} sent, ${deliveryResults.failed} failed`);
    }
  );

  return {
    total: recipients.length,
    sent: deliveryResults.sent,
    failed: deliveryResults.failed,
    skipped: skippedRecipients.length,
    failedRecipients: deliveryResults.failedRecipients,
    skippedRecipients,
  };
};
