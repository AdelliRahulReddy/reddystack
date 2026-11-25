import { Button } from '@/components/ui/button';

/** Signs out of Cloudflare Access (ends the admin session on this device). */
export default function AdminLogout() {
  return (
    <Button asChild variant="ghost" size="sm">
      <a href="/cdn-cgi/access/logout">Sign out</a>
    </Button>
  );
}
