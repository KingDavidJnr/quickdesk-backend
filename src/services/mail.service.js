import { parseCSV } from './csv.service.js';
import { processInBatches } from '../utils/batchSender.js';
import { updateCampaign } from './campaignStore.js';
import { DEFAULT_BATCH_SIZE, DEFAULT_DELAY } from '../constants/index.js';

export const sendCampaign = async (campaignId, file, { subject, html, senderName, senderEmail, replyTo, batchSize, delay }) => {
  const { recipients, skippedRecipients } = await parseCSV(file.buffer);

  updateCampaign(campaignId, {
    status: 'processing',
    skippedRecipients,
    progress: { total: recipients.length, processed: 0, sent: 0, failed: 0 },
  });

  const mailOptions = { subject, html, senderName, senderEmail, replyTo };
  const actualBatchSize = batchSize || DEFAULT_BATCH_SIZE;
  const actualDelay = delay || DEFAULT_DELAY;

  console.log(`Campaign ${campaignId}: ${recipients.length} valid recipients, ${skippedRecipients.length} skipped`);

  const deliveryResults = await processInBatches(
    recipients,
    mailOptions,
    actualBatchSize,
    actualDelay,
    (processed, total, batchResults) => {
      console.log(`Campaign ${campaignId}: ${processed}/${total} processed, ${batchResults.sent} sent, ${batchResults.failed} failed`);
      updateCampaign(campaignId, {
        progress: { total, processed, sent: deliveryResults.sent, failed: deliveryResults.failed },
      });
    }
  );

  const summary = {
    total: recipients.length,
    sent: deliveryResults.sent,
    failed: deliveryResults.failed,
    skipped: skippedRecipients.length,
  };

  updateCampaign(campaignId, {
    status: 'completed',
    summary,
    failedRecipients: deliveryResults.failedRecipients,
    progress: {
      total: recipients.length,
      processed: recipients.length,
      sent: deliveryResults.sent,
      failed: deliveryResults.failed,
    },
  });

  console.log(`Campaign ${campaignId} completed: ${summary.sent} sent, ${summary.failed} failed, ${summary.skipped} skipped`);
};
