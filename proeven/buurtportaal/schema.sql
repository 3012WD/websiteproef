CREATE TABLE IF NOT EXISTS bijdragen (
  id TEXT PRIMARY KEY,
  soort TEXT NOT NULL CHECK (soort IN ('activiteit', 'ondernemer', 'vereniging', 'aanspraak')),
  eigenaar TEXT,
  email TEXT,
  organisatie TEXT REFERENCES bijdragen(id),
  voorstel TEXT NOT NULL,
  publiek TEXT,
  fase TEXT NOT NULL CHECK (fase IN ('ingediend', 'gepubliceerd', 'afgewezen')),
  versie INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS bijdragen_eigenaar ON bijdragen(eigenaar);
CREATE INDEX IF NOT EXISTS bijdragen_organisatie ON bijdragen(organisatie);
CREATE INDEX IF NOT EXISTS bijdragen_wachtrij ON bijdragen(fase);
CREATE UNIQUE INDEX IF NOT EXISTS een_open_aanspraak ON bijdragen(eigenaar,organisatie)
 WHERE soort = 'aanspraak' AND fase = 'ingediend';

CREATE TRIGGER IF NOT EXISTS draag_organisatie_over
BEFORE UPDATE OF fase ON bijdragen
WHEN NEW.soort='aanspraak' AND OLD.fase='ingediend' AND NEW.fase='gepubliceerd'
BEGIN
  UPDATE bijdragen SET eigenaar=NEW.eigenaar, email=NEW.email, versie=versie+1
  WHERE id=NEW.organisatie AND versie=json_extract(OLD.voorstel,'$.doelversie');
  SELECT CASE WHEN changes()<>1 THEN RAISE(ABORT,'profiel intussen gewijzigd') END;
END;
