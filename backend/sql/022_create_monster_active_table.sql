-- Table for monsters in active games
CREATE TABLE monster_active (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    monsterCopyGuid UUID NOT NULL, -- guid of the monster_copy
    currentHP INTEGER,
    currentAE INTEGER,
    status TEXT, -- e.g., stunned, enraged, etc.
    position JSONB, -- position/state in the game
    CONSTRAINT fk_monsterCopyGuid FOREIGN KEY (monsterCopyGuid) REFERENCES monster_copy(guid)
);
