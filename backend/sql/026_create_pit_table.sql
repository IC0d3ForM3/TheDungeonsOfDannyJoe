-- Table for pits in games
CREATE TABLE pit (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    gameGuid UUID NOT NULL, -- guid of the dungeon (admin or creator)
    gameCopyGuid UUID NOT NULL, -- guid of the game copy (admin or creator)
    description TEXT,
    requiredItemId UUID, -- item required to cross the pit
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_requiredItemId FOREIGN KEY (requiredItemId) REFERENCES item(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
    -- Note: gameGuid and gameCopyGuid should reference the appropriate dungeon and game copy tables
);
