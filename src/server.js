import app from './app.js';
import { PORT } from './constants/index.js';
import { createTransporter, verifyTransporter } from './config/mail.js';

const start = async () => {
  try {
    createTransporter();
    await verifyTransporter();
    console.log('Transporter verified');
  } catch (error) {
    console.error('Failed to verify SES transporter:', error.message);
    console.log('Server will start but email sending will fail until SES credentials are configured.');
  }

  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
};

start();
