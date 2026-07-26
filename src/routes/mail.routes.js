import { Router } from 'express';
import { upload } from '../middleware/upload.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { sendMail } from '../controllers/mail.controller.js';

const router = Router();

router.post('/send', upload.single('csv'), validateRequest, sendMail);

export default router;
