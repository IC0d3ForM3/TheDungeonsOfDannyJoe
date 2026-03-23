-- Table for potion copies
CREATE TABLE potion_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    originalPotionGuid UUID NOT NULL, -- guid of the original potion
    name VARCHAR(100) NOT NULL,
    description TEXT,
    type VARCHAR(50),
    range VARCHAR(50),
    effectTo VARCHAR(100),
    effectTime INTEGER, -- duration in rounds or seconds
    effectNumber INTEGER, -- magnitude of effect
    value INTEGER,
    image TEXT,
    sound TEXT,
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_originalPotionGuid FOREIGN KEY (originalPotionGuid) REFERENCES potion(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
);
