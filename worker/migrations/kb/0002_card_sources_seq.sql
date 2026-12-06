-- Più citazioni della stessa fonte per una scheda: la chiave include un progressivo.
-- Prima, con chiave (card_id, source_id), una seconda citazione della stessa fonte sostituiva la prima.
CREATE TABLE card_sources_new (
  card_id INTEGER NOT NULL,
  source_id INTEGER NOT NULL,
  seq INTEGER NOT NULL DEFAULT 0,
  locator TEXT,
  quote TEXT,
  PRIMARY KEY (card_id, source_id, seq)
);
INSERT INTO card_sources_new (card_id, source_id, seq, locator, quote)
  SELECT card_id, source_id, 0, locator, quote FROM card_sources;
DROP TABLE card_sources;
ALTER TABLE card_sources_new RENAME TO card_sources;
