import Tesseract from 'tesseract.js';
import { parseDateFromText } from './dates.js';

export async function runOcr(file, onProgress) {
  const result = await Tesseract.recognize(file, 'eng', {
    logger: (message) => {
      if (message.status === 'recognizing text' && typeof onProgress === 'function') {
        onProgress(Math.round(message.progress * 100));
      }
    },
  });

  const text = result?.data?.text || '';
  const dueDate = parseDateFromText(text);

  return { text, dueDate };
}
