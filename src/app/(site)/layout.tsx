import SiteChrome from "@/components/site/SiteChrome";
import { getDb } from "@/lib/db";
import { DEFAULT_SETTINGS, getSettings } from "@/lib/settings";
import { SettingsProvider } from "@/lib/useSettings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = (await getSettings(await getDb())) ?? DEFAULT_SETTINGS;
  return (
    <SettingsProvider settings={settings}>
      <SiteChrome>{children}</SiteChrome>
    </SettingsProvider>
  );
}
