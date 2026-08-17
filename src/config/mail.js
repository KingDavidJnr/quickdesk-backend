import nodemailer from 'nodemailer';
import { SES_CONFIG } from '../constants/index.js';

let transporter = null;

export const createTransporter = () => {
  transporter = nodemailer.createTransport({
    host: SES_CONFIG.host,
    port: SES_CONFIG.port,
    secure: SES_CONFIG.port === 465,
    auth: {
      user: SES_CONFIG.auth.user,
      pass: SES_CONFIG.auth.pass,
    },
  });

  return transporter;
};

export const getTransporter = () => {
  if (!transporter) {
    throw new Error('Transporter not initialized. Call createTransporter first.');
  }
  return transporter;
};

export const verifyTransporter = async () => {
  await transporter.verify();
};
