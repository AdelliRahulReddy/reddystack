-- Where each enquiry came from (owner-approved plan, 2026-12-03).
-- Additive only: existing rows get '' and old code that does not name these
-- columns keeps working, so this can be applied before the code that writes them.
ALTER TABLE enquiries ADD COLUMN landing_page TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN source_page TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN market TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN channel TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN utm_source TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN utm_medium TEXT NOT NULL DEFAULT '';
ALTER TABLE enquiries ADD COLUMN utm_campaign TEXT NOT NULL DEFAULT '';
