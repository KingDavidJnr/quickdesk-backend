const REQUIRED_FIELDS = ['subject', 'html', 'senderName', 'senderEmail', 'replyTo'];

export const validateRequest = (req, res, next) => {
  const missingFields = [];

  for (const field of REQUIRED_FIELDS) {
    if (!req.body[field] || !req.body[field].toString().trim()) {
      missingFields.push(field);
    }
  }

  if (!req.file) {
    missingFields.push('csv');
  }

  if (missingFields.length > 0) {
    return res.status(400).json({
      success: false,
      message: `Missing required fields: ${missingFields.join(', ')}`,
    });
  }

  next();
};
