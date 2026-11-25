import type { Currency, Service, ServiceOption } from '@/types/database';
import { type Db, now, run, selectAll } from './db';

// Public + admin reads/writes for the services catalogue. Reads return null
// when the database is unavailable, so callers can show an honest state.

/** Active services in one currency: INR for India pages, USD for country pages. */
export async function listActiveServices(client: Db | null, currency: Currency = 'INR'): Promise<Service[] | null> {
  return selectAll<Service>(
    client,
    'services_list',
    'SELECT * FROM services WHERE is_active = 1 AND currency = ? ORDER BY sort_order',
    [currency],
    ['is_active'],
  );
}

export async function listAllServices(client: Db | null): Promise<Service[] | null> {
  return selectAll<Service>(client, 'services_list_all', 'SELECT * FROM services ORDER BY currency DESC, sort_order', [], ['is_active']);
}

export async function listServiceOptions(client: Db | null): Promise<ServiceOption[] | null> {
  return selectAll<ServiceOption>(client, 'service_options_list', 'SELECT * FROM service_options');
}

export type ServiceInput = Partial<Service>;

/** Insert or update one service. Used only from the admin panel. */
export async function saveService(client: Db | null, service: ServiceInput): Promise<boolean> {
  if (!service.name?.trim()) return false;
  const values = [
    service.name,
    service.slug || slugify(service.name),
    service.description ?? '',
    service.includes ?? '',
    service.excludes ?? '',
    service.delivery_time ?? '',
    service.billing_type ?? 'one_time',
    service.base_price ?? 0,
    service.currency ?? 'INR',
    service.is_active === false ? 0 : 1,
    service.sort_order ?? 0,
  ];
  const changed = service.id
    ? await run(
        client,
        'service_save',
        `UPDATE services SET name = ?, slug = ?, description = ?, includes = ?, excludes = ?, delivery_time = ?,
         billing_type = ?, base_price = ?, currency = ?, is_active = ?, sort_order = ?, updated_at = ? WHERE id = ?`,
        [...values, now(), service.id],
      )
    : await run(
        client,
        'service_save',
        `INSERT INTO services (id, name, slug, description, includes, excludes, delivery_time, billing_type, base_price, currency, is_active, sort_order)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [crypto.randomUUID(), ...values],
      );
  return changed === 1;
}

export async function setServiceActive(client: Db | null, id: string, isActive: boolean): Promise<boolean> {
  return (await run(client, 'service_toggle', 'UPDATE services SET is_active = ?, updated_at = ? WHERE id = ?', [isActive ? 1 : 0, now(), id])) === 1;
}

export type ServiceOptionInput = Partial<ServiceOption> & { service_id: string; option_name: string };

export async function saveServiceOption(client: Db | null, option: ServiceOptionInput): Promise<boolean> {
  const values = [option.service_id, option.option_name, option.extra_price ?? 0, option.description ?? ''];
  const changed = option.id
    ? await run(
        client,
        'service_option_save',
        'UPDATE service_options SET service_id = ?, option_name = ?, extra_price = ?, description = ?, updated_at = ? WHERE id = ?',
        [...values, now(), option.id],
      )
    : await run(
        client,
        'service_option_save',
        'INSERT INTO service_options (id, service_id, option_name, extra_price, description) VALUES (?, ?, ?, ?, ?)',
        [crypto.randomUUID(), ...values],
      );
  return changed === 1;
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
