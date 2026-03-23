-- Table for items
CREATE TABLE item (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    type VARCHAR(50),
    effectToDamage INTEGER,
    effectToToHit INTEGER,
    range VARCHAR(50),
    value INTEGER,
    curseId UUID, -- guid to a curse (not the copy)
    isKey BOOLEAN NOT NULL DEFAULT FALSE,
    weight NUMERIC(10,2), -- how heavy the item is
    guidToDoor UUID, -- guid to a door (to be implemented)
    image TEXT,
    sound TEXT,
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_curseId FOREIGN KEY (curseId) REFERENCES curse(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
);
