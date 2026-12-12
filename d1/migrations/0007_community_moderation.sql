ALTER TABLE community_posts ADD COLUMN reason TEXT NOT NULL DEFAULT 'Legacy submission';
ALTER TABLE community_posts ADD COLUMN text_hash TEXT;
ALTER TABLE community_posts ADD COLUMN sketch_hash TEXT;
CREATE INDEX community_text_hash ON community_posts(text_hash);
CREATE INDEX community_sketch_hash ON community_posts(sketch_hash);
CREATE TABLE community_people (
  author_key TEXT PRIMARY KEY,
  blocked INTEGER NOT NULL DEFAULT 0,
  trusted INTEGER NOT NULL DEFAULT 0
);
INSERT INTO community_people (author_key) SELECT DISTINCT author_key FROM community_posts;
CREATE TABLE community_sessions (
  token_hash TEXT PRIMARY KEY,
  author_key TEXT NOT NULL,
  expires INTEGER NOT NULL
);
CREATE TABLE community_reports (
  post_id TEXT NOT NULL REFERENCES community_posts(id) ON DELETE CASCADE,
  reporter TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at TEXT NOT NULL,
  resolved INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY(post_id,reporter)
);
CREATE INDEX community_open_reports ON community_reports(resolved,post_id);
CREATE TABLE community_history (
  seq INTEGER PRIMARY KEY AUTOINCREMENT,
  post_id TEXT NOT NULL,
  event TEXT NOT NULL,
  reason TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TRIGGER wall_submitted AFTER INSERT ON community_posts BEGIN
  INSERT INTO community_history(post_id,event,reason,created_at)
    VALUES (NEW.id, NEW.status, NEW.reason, NEW.created_at);
END;
CREATE TRIGGER wall_reported AFTER INSERT ON community_reports BEGIN
  INSERT INTO community_history(post_id,event,reason,created_at)
    VALUES (NEW.post_id,'reported', NEW.reason, NEW.created_at);
END;
CREATE VIEW community_visible AS
  SELECT p.*, substr(p.author_key,1,20) AS profile, a.trusted FROM community_posts p
  JOIN community_people a ON p.author_key=a.author_key
  WHERE p.status='approved' AND a.blocked=0;
