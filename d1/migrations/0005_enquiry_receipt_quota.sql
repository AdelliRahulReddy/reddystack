-- Receipt deduplication and a separate cap protect the owner alert quota.
CREATE TABLE enquiry_receipt_quota (
  day TEXT NOT NULL,
  recipient_hash TEXT NOT NULL,
  PRIMARY KEY (day, recipient_hash)
) WITHOUT ROWID;
