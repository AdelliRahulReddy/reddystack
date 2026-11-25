import SettingsEditor from '@/components/admin/SettingsEditor';
import { requireAdmin } from '@/lib/admin';
import { getDb } from '@/lib/db';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';

export const dynamic = 'force-dynamic';

const SettingsAdminPage = async () => {
  await requireAdmin();
  const client = await getDb();
  const settings = await getSettings(client);

  return (
    <div className="grid gap-6">
      <div>
        <h1 className="font-display text-[28px] font-semibold tracking-[-0.02em]">Settings</h1>
        <p className="mt-1 text-muted-foreground">Contact details, advance percentage and guarantee text.</p>
      </div>
      <SettingsEditor settings={settings ?? DEFAULT_SETTINGS} />
    </div>
  );
};

export default SettingsAdminPage;
