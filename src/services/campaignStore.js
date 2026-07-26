import { randomUUID } from 'crypto';

const campaigns = new Map();

export const createCampaign = () => {
  const id = randomUUID();
  campaigns.set(id, {
    campaignId: id,
    status: 'pending',
    summary: null,
    failedRecipients: [],
    skippedRecipients: [],
    progress: null,
  });
  return id;
};

export const getCampaign = (id) => campaigns.get(id) || null;

export const updateCampaign = (id, data) => {
  const campaign = campaigns.get(id);
  if (campaign) Object.assign(campaign, data);
};
