import { sendCampaign } from '../services/mail.service.js';
import { createCampaign, getCampaign } from '../services/campaignStore.js';

export const sendMail = async (req, res, next) => {
  try {
    const campaignId = createCampaign();

    const { subject, html, senderName, senderEmail, replyTo } = req.body;
    const file = req.file;

    const batchSize = req.body.batchSize ? parseInt(req.body.batchSize, 10) : undefined;
    const delay = req.body.delay ? parseInt(req.body.delay, 10) : undefined;

    sendCampaign(campaignId, file, { subject, html, senderName, senderEmail, replyTo, batchSize, delay });

    res.status(202).json({ message: 'Campaign started', campaignId });
  } catch (error) {
    next(error);
  }
};

export const getCampaignStatus = (req, res) => {
  const { campaignId } = req.params;
  const campaign = getCampaign(campaignId);

  if (!campaign) {
    return res.status(404).json({ message: 'Campaign not found' });
  }

  const response = {
    message: campaign.status === 'completed' ? 'Campaign completed' : 'Campaign in progress',
    campaignId: campaign.campaignId,
    status: campaign.status,
  };

  if (campaign.status === 'completed') {
    response.summary = campaign.summary;
    response.failedRecipients = campaign.failedRecipients;
    response.skippedRecipients = campaign.skippedRecipients;
  } else {
    response.progress = campaign.progress;
  }

  res.json(response);
};
