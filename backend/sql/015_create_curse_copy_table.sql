-- Table for copies of curses, linked to treasure
CREATE TABLE curse_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    range VARCHAR(50),
    effect TEXT,
    damage INTEGER,
    treasureId UUID NOT NULL, -- guid of the treasure the curse is in
    CONSTRAINT fk_treasureId FOREIGN KEY (treasureId) REFERENCES treasure(guid)
);
