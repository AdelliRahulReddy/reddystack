CREATE TABLE community_posts (
  id TEXT PRIMARY KEY,
  author_key TEXT NOT NULL,
  name TEXT NOT NULL,
  topic TEXT NOT NULL CHECK (topic IN ('Design','Development','Learning')),
  message TEXT NOT NULL,
  drawing TEXT NOT NULL DEFAULT '[]',
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','hidden')),
  created_at TEXT NOT NULL,
  approved_at TEXT
);
CREATE INDEX community_recent ON community_posts(status, approved_at DESC);
CREATE INDEX community_by_author ON community_posts(author_key, created_at);

CREATE TABLE community_lessons (
  slug TEXT PRIMARY KEY,
  topic TEXT NOT NULL,
  title TEXT NOT NULL,
  prompt TEXT NOT NULL,
  exercise TEXT NOT NULL,
  url TEXT NOT NULL,
  resource TEXT NOT NULL
);
INSERT INTO community_lessons VALUES
('logo','Design','Draw a logo in 12 strokes','Pick a local business. How few lines do you need to make it recognisable?','Choose a café, florist or bicycle shop. Draw one object from memory. Remove every line you can without losing the idea. Post your sketch and tell us what you left out.','https://design.google/library','Google Design'),
('model','Learning','Test a model on a real brief','Find out where an assistant needs better instructions.','Give a model a fictional shop description and ask for a homepage headline. Try again with the audience, location and one constraint. Compare both lines for accuracy. Share the better one and explain what changed.','https://developers.google.com/machine-learning/crash-course','Google Machine Learning Crash Course'),
('stack','Development','Build a faster portfolio','Find the heaviest part of a site you own.','Open your page in PageSpeed Insights. Choose one recommendation, make the change and repeat the test under the same conditions. Share what you changed and whether it helped.','https://pagespeed.web.dev/','PageSpeed Insights');
