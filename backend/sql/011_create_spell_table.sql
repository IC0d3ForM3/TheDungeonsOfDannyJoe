-- Table for spells
CREATE TABLE spell (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    CONSTRAINT uq_spell_guid UNIQUE (guid),
    creatorGuid UUID NOT NULL, -- guid of the user or entity who created the spell
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    range VARCHAR(50),
    effectOn VARCHAR(100),
    effectRounds INTEGER,
    CONSTRAINT fk_creatorGuid FOREIGN KEY (creatorGuid) REFERENCES users(guid)
);
