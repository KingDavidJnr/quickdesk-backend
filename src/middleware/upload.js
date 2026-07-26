import multer from 'multer';

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
  const isCSV = file.mimetype === 'text/csv'
    || file.originalname.endsWith('.csv')
    || file.mimetype === 'application/vnd.ms-excel';

  if (isCSV) {
    cb(null, true);
  } else {
    cb(new Error('Only CSV files are allowed.'), false);
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 },
});
