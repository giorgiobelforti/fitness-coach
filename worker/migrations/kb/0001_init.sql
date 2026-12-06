-- Base di conoscenza della Divisione Nutrizione (Cloudflare D1, database "fitness-coach-kb").
-- Metodo: docs/knowledge/divisione-nutrizione/00-metodo.md
-- Tempi in secondi Unix. I contenuti stanno solo nel database, mai nel repo.

-- Curriculum e registro di copertura: ogni argomento è una riga con il suo stato.
CREATE TABLE IF NOT EXISTS nodes (
  id TEXT PRIMARY KEY,                    -- "1", "1.03", "1.03.02"
  parent_id TEXT,
  level INTEGER NOT NULL,                 -- 1 area, 2 modulo, 3 argomento
  title TEXT NOT NULL,
  ord INTEGER NOT NULL,
  priority INTEGER NOT NULL,              -- più basso = prima
  status TEXT NOT NULL DEFAULT 'todo',    -- todo|claimed|drafted|verified|blocked
  claimed_by TEXT,
  claimed_at INTEGER,
  attempts INTEGER NOT NULL DEFAULT 0,
  blocked_reason TEXT,
  summary TEXT,                           -- riassunto, max 900 caratteri
  card_count INTEGER NOT NULL DEFAULT 0,
  updated_at INTEGER
);
CREATE INDEX IF NOT EXISTS nodes_queue ON nodes(level, status, priority, ord);
CREATE INDEX IF NOT EXISTS nodes_parent ON nodes(parent_id);

-- Schede atomiche: una sola affermazione verificabile per scheda.
CREATE TABLE IF NOT EXISTS cards (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  node_id TEXT NOT NULL,
  claim TEXT NOT NULL,                    -- max 280 caratteri
  detail TEXT,                            -- max 700 caratteri
  population TEXT NOT NULL,
  grade TEXT NOT NULL,                    -- high|moderate|low|very_low|consensus
  cautions TEXT,
  red_flag INTEGER NOT NULL DEFAULT 0,
  aliases TEXT,                           -- sinonimi, anche italiani, separati da "; "
  tags TEXT,                              -- "goal:cut cond:ckd sport:endurance"
  status TEXT NOT NULL DEFAULT 'NV',      -- NV|V|disputed|retired
  claim_hash TEXT NOT NULL UNIQUE,
  version INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER,
  reviewed_at INTEGER,
  next_review INTEGER
);
CREATE INDEX IF NOT EXISTS cards_node ON cards(node_id, status);

CREATE TABLE IF NOT EXISTS card_values (
  card_id INTEGER NOT NULL,
  name TEXT NOT NULL,                     -- es. "protein_intake"
  low REAL,
  high REAL,
  unit TEXT NOT NULL,                     -- es. "g/kg/d"
  basis TEXT,                             -- es. "body weight", "per meal"
  PRIMARY KEY (card_id, name)
);

CREATE TABLE IF NOT EXISTS sources (
  id INTEGER PRIMARY KEY,
  pmid TEXT UNIQUE,
  doi TEXT UNIQUE,
  url TEXT,
  title TEXT NOT NULL,
  year INTEGER,
  kind TEXT,                              -- guideline|meta|sr|rct|cohort|position|db|textbook|other
  org TEXT,
  license TEXT,
  checked_at INTEGER                      -- quando check-source ha confermato che esiste
);

CREATE TABLE IF NOT EXISTS card_sources (
  card_id INTEGER NOT NULL,
  source_id INTEGER NOT NULL,
  locator TEXT,                           -- pagina, tabella, sezione
  quote TEXT,                             -- citazione testuale breve, max 200 caratteri
  PRIMARY KEY (card_id, source_id)
);

CREATE TABLE IF NOT EXISTS card_versions (
  card_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  snapshot TEXT NOT NULL,                 -- JSON della scheda prima della modifica
  reason TEXT,
  changed_at INTEGER,
  PRIMARY KEY (card_id, version)
);

-- Strato wiki: pagine di sintesi collegate. I numeri si citano come {card:slug}.
CREATE TABLE IF NOT EXISTS pages (
  id INTEGER PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  node_id TEXT,                           -- modulo di riferimento; NULL per concetti trasversali
  kind TEXT NOT NULL DEFAULT 'module',    -- module|concept|answer
  title TEXT NOT NULL,
  summary TEXT NOT NULL,                  -- max 200 caratteri
  body TEXT NOT NULL,                     -- markdown, circa 600 parole al massimo
  status TEXT NOT NULL DEFAULT 'NV',      -- NV|V|retired
  version INTEGER NOT NULL DEFAULT 1,
  created_at INTEGER,
  reviewed_at INTEGER
);
CREATE INDEX IF NOT EXISTS pages_node ON pages(node_id);

CREATE TABLE IF NOT EXISTS page_links (
  from_slug TEXT NOT NULL,
  to_slug TEXT NOT NULL,
  PRIMARY KEY (from_slug, to_slug)
);
CREATE TABLE IF NOT EXISTS page_cards (
  page_slug TEXT NOT NULL,
  card_slug TEXT NOT NULL,
  PRIMARY KEY (page_slug, card_slug)
);
CREATE TABLE IF NOT EXISTS page_versions (
  page_id INTEGER NOT NULL,
  version INTEGER NOT NULL,
  snapshot TEXT NOT NULL,
  reason TEXT,
  changed_at INTEGER,
  PRIMARY KEY (page_id, version)
);

-- Registro delle esecuzioni e degli host non raggiunti.
CREATE TABLE IF NOT EXISTS runs (
  id TEXT PRIMARY KEY,
  kind TEXT,                              -- study|monthly|lint|manual
  started_at INTEGER,
  ended_at INTEGER,
  nodes_done INTEGER DEFAULT 0,
  cards_new INTEGER DEFAULT 0,
  cards_rejected INTEGER DEFAULT 0,
  notes TEXT
);
CREATE TABLE IF NOT EXISTS fetch_failures (
  host TEXT,
  url TEXT,
  node_id TEXT,
  at INTEGER
);

-- Ricerca a testo pieno.
CREATE VIRTUAL TABLE IF NOT EXISTS cards_fts USING fts5(
  claim, detail, aliases, tags, population,
  content='cards', content_rowid='id',
  tokenize='porter unicode61 remove_diacritics 2'
);
CREATE TRIGGER IF NOT EXISTS cards_ai AFTER INSERT ON cards BEGIN
  INSERT INTO cards_fts(rowid, claim, detail, aliases, tags, population)
  VALUES (new.id, new.claim, new.detail, new.aliases, new.tags, new.population);
END;
CREATE TRIGGER IF NOT EXISTS cards_ad AFTER DELETE ON cards BEGIN
  INSERT INTO cards_fts(cards_fts, rowid, claim, detail, aliases, tags, population)
  VALUES ('delete', old.id, old.claim, old.detail, old.aliases, old.tags, old.population);
END;
CREATE TRIGGER IF NOT EXISTS cards_au AFTER UPDATE ON cards BEGIN
  INSERT INTO cards_fts(cards_fts, rowid, claim, detail, aliases, tags, population)
  VALUES ('delete', old.id, old.claim, old.detail, old.aliases, old.tags, old.population);
  INSERT INTO cards_fts(rowid, claim, detail, aliases, tags, population)
  VALUES (new.id, new.claim, new.detail, new.aliases, new.tags, new.population);
END;

CREATE VIRTUAL TABLE IF NOT EXISTS pages_fts USING fts5(
  title, summary, body,
  content='pages', content_rowid='id',
  tokenize='porter unicode61 remove_diacritics 2'
);
CREATE TRIGGER IF NOT EXISTS pages_ai AFTER INSERT ON pages BEGIN
  INSERT INTO pages_fts(rowid, title, summary, body) VALUES (new.id, new.title, new.summary, new.body);
END;
CREATE TRIGGER IF NOT EXISTS pages_ad AFTER DELETE ON pages BEGIN
  INSERT INTO pages_fts(pages_fts, rowid, title, summary, body)
  VALUES ('delete', old.id, old.title, old.summary, old.body);
END;
CREATE TRIGGER IF NOT EXISTS pages_au AFTER UPDATE ON pages BEGIN
  INSERT INTO pages_fts(pages_fts, rowid, title, summary, body)
  VALUES ('delete', old.id, old.title, old.summary, old.body);
  INSERT INTO pages_fts(rowid, title, summary, body) VALUES (new.id, new.title, new.summary, new.body);
END;
