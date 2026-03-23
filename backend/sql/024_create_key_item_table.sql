-- Table for keys (items that can open doors)
CREATE TABLE key_item (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    curseId UUID, -- guid to a curse (not the copy)
    image TEXT,
    sound TEXT,
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_curseId FOREIGN KEY (curseId) REFERENCES curse(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
);
