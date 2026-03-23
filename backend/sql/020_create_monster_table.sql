-- Table for monsters
CREATE TABLE monster (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    userid UUID NOT NULL, -- user who created or last updated
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50),
    treasureId UUID, -- guid to a treasure
    speed INTEGER,
    image TEXT,
    sound TEXT,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    ae INTEGER, -- Action Economy
    numberOfAttacks INTEGER,
    damagePerAttack INTEGER,
    hp INTEGER,
    ac INTEGER,
    runAt INTEGER, -- condition to run
    spEarned INTEGER, -- SP earned from defeating this monster
    movementType VARCHAR(50), -- e.g., stationary, patrol, roam
    movementRange INTEGER, -- how far the monster can move from its start
    siteRange INTEGER, -- how far the monster can see the PC
    spells JSONB, -- list of spell guids
    weapons JSONB, -- list of weapon guids (must be part of a treasure)
    CONSTRAINT fk_userid FOREIGN KEY (userid) REFERENCES users(guid),
    CONSTRAINT fk_treasureId FOREIGN KEY (treasureId) REFERENCES treasure(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
);
