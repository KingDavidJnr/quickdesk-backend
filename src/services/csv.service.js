import { Readable } from 'stream';
import csvParser from 'csv-parser';
import { validateEmail } from '../utils/validateEmail.js';

export const parseCSV = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const recipients = [];
    const skippedRecipients = [];

    const readable = Readable.from(fileBuffer.toString());
    readable
      .pipe(csvParser())
      .on('data', (row) => {
        const email = (row.email || '').trim();
        if (!email) return;

        if (validateEmail(email)) {
          recipients.push({ email, name: (row.name || '').trim() });
        } else {
          skippedRecipients.push({ email, reason: 'Invalid email format' });
        }
      })
      .on('end', () => {
        resolve({ recipients, skippedRecipients });
      })
      .on('error', (error) => {
        reject(error);
      });
  });
};
