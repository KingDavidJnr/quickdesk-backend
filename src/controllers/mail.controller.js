import { sendCampaign } from '../services/mail.service.js';

export const sendMail = async (req, res, next) => {
  try {
    console.log('Campaign started');

    const { subject, html, senderName, senderEmail, replyTo } = req.body;
    const file = req.file;

    const batchSize = req.body.batchSize ? parseInt(req.body.batchSize, 10) : undefined;
    const delay = req.body.delay ? parseInt(req.body.delay, 10) : undefined;

    const summary = await sendCampaign(file, {
      subject,
      html,
      senderName,
      senderEmail,
      replyTo,
      batchSize,
      delay,
    });

    console.log(`Campaign completed: ${summary.sent} sent, ${summary.failed} failed, ${summary.skipped} skipped`);

    res.json({
      message: 'Campaign completed',
      summary: {
        total: summary.total,
        sent: summary.sent,
        failed: summary.failed,
        skipped: summary.skipped,
      },
      failedRecipients: summary.failedRecipients,
      skippedRecipients: summary.skippedRecipients,
    });
  } catch (error) {
    next(error);
  }
};
