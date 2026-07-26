import 'dotenv/config';

export const PORT = process.env.PORT || 3000;

export const SES_CONFIG = {
  host: process.env.SES_HOST,
  port: parseInt(process.env.SES_PORT, 10),
  auth: {
    user: process.env.SES_SMTP_USERNAME,
    pass: process.env.SES_SMTP_PASSWORD,
  },
};

export const DEFAULT_BATCH_SIZE = parseInt(process.env.DEFAULT_BATCH_SIZE, 10) || 25;
export const DEFAULT_DELAY = parseInt(process.env.DEFAULT_DELAY, 10) || 1000;
