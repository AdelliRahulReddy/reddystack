import type { Faq } from '@/types/database';
import { type Db, now, run, selectAll } from './db';

export async function listFaqs(client: Db | null): Promise<Faq[] | null> {
  return selectAll<Faq>(client, 'faqs_list', 'SELECT * FROM faqs WHERE is_shown = 1 ORDER BY sort_order', [], ['is_shown']);
}

/** Admin: all FAQs, including hidden ones. */
export async function listAllFaqs(client: Db | null): Promise<Faq[] | null> {
  return selectAll<Faq>(client, 'faqs_list_all', 'SELECT * FROM faqs ORDER BY sort_order', [], ['is_shown']);
}

export type FaqInput = Partial<Faq> & { question: string; answer: string };

export async function saveFaq(client: Db | null, faq: FaqInput): Promise<boolean> {
  const values = [faq.question, faq.answer, faq.is_shown === false ? 0 : 1, faq.sort_order ?? 0];
  const changed = faq.id
    ? await run(client, 'faq_save', 'UPDATE faqs SET question = ?, answer = ?, is_shown = ?, sort_order = ?, updated_at = ? WHERE id = ?', [...values, now(), faq.id])
    : await run(client, 'faq_save', 'INSERT INTO faqs (id, question, answer, is_shown, sort_order) VALUES (?, ?, ?, ?, ?)', [crypto.randomUUID(), ...values]);
  return changed === 1;
}

export async function deleteFaq(client: Db | null, id: string): Promise<boolean> {
  return (await run(client, 'faq_delete', 'DELETE FROM faqs WHERE id = ?', [id])) === 1;
}
