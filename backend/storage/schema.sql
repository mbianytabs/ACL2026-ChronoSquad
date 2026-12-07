CREATE TABLE IF NOT EXISTS user (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE CHECK (length(trim(username)) > 0),
    password_hash TEXT NOT NULL CHECK (length(password_hash) > 0),
    created_at TEXT NOT NULL,
    holiday_zone TEXT NOT NULL DEFAULT 'metropole'
) STRICT;


CREATE TABLE IF NOT EXISTS agenda (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL CHECK (length(trim(name)) > 0),
    color TEXT NOT NULL DEFAULT '#3b82f6'
        CHECK (length(color) = 7 AND substr(color, 1, 1) = '#'
            AND substr(color, 2) NOT GLOB '*[^0-9a-fA-F]*'),
    owner_id INTEGER NOT NULL REFERENCES user(id) ON DELETE RESTRICT,
    created_at TEXT NOT NULL
) STRICT;

CREATE TABLE IF NOT EXISTS evenement (
    id TEXT PRIMARY KEY NOT NULL,
    agenda_id TEXT NOT NULL REFERENCES agenda(id) ON DELETE RESTRICT,
    title TEXT NOT NULL CHECK (length(trim(title)) > 0),
    start TEXT NOT NULL CHECK (julianday(start) IS NOT NULL),
    end TEXT NOT NULL CHECK (julianday(end) IS NOT NULL AND julianday(end) > julianday(start)),
    location TEXT NOT NULL DEFAULT '',
    description TEXT NOT NULL DEFAULT '',
    all_day INTEGER NOT NULL DEFAULT 0 CHECK (all_day IN (0, 1))
) STRICT;

CREATE INDEX IF NOT EXISTS agenda_owner_idx ON agenda(owner_id);
CREATE INDEX IF NOT EXISTS evenement_agenda_start_idx ON evenement(agenda_id, start);

CREATE TABLE IF NOT EXISTS partage (
    agenda_id TEXT NOT NULL REFERENCES agenda(id) ON DELETE CASCADE,
    user_id INTEGER NOT NULL REFERENCES user(id) ON DELETE CASCADE,
    PRIMARY KEY (agenda_id, user_id)
) STRICT;

CREATE INDEX IF NOT EXISTS partage_user_idx ON partage(user_id);
