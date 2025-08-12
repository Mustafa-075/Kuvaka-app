import { nanoid } from '@reduxjs/toolkit';
import { timeNowISO } from './time';

export function dummyMessages(page = 1, count = 20) {
  return Array.from({ length: count }).map((_, i) => ({
    id: nanoid(),
    sender: i % 2 === 0 ? 'gemini' : 'user',
    text: `Older message ${i + 1} from page ${page}`,
    createdAt: timeNowISO(),
    image: null,
  }));
}
