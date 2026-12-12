// The Cloudflare bindings this app uses (see wrangler.jsonc). Hand-typed with
// only the methods we call: Wrangler's full runtime types clash with the DOM
// types the site's browser code needs.

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(column?: string): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<{ results: T[] }>;
  run(): Promise<{ meta: { changes: number } }>;
}

interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<{ meta: { changes: number } }[]>;
}

interface RateLimit {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}

interface CloudflareEnv {
  DB?: D1Database;
  ENQUIRY_EMAIL?: {
    send(message: {
      from: { email: string; name: string };
      to: string;
      replyTo?: string;
      subject: string;
      text: string;
      html: string;
      headers?: Record<string, string>;
      attachments?: Array<{
        filename: string;
        type: string;
        disposition: 'inline';
        contentId: string;
        content: string;
      }>;
    }): Promise<{ messageId: string }>;
  };
  FORM_LIMITER?: RateLimit;
  ACCESS_TEAM_DOMAIN?: string;
  ACCESS_AUD?: string;
  ADMIN_EMAIL?: string;
}
