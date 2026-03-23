-- Table for copies of spells, linked to treasure
CREATE TABLE spell_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    originalSpellGuid UUID NOT NULL, -- guid of the original spell
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    range VARCHAR(50),
    effectOn VARCHAR(100),
    effectRounds INTEGER,
    treasureId UUID NOT NULL, -- guid of the treasure the spell is in
    CONSTRAINT fk_originalSpellGuid FOREIGN KEY (originalSpellGuid) REFERENCES spell(guid),
    CONSTRAINT fk_treasureId FOREIGN KEY (treasureId) REFERENCES treasure(guid)
);
