-- Table for treasures
CREATE TABLE treasure (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    gameGuid UUID NOT NULL, -- guid of the dungeon (admin or creator)
    gameCopyGuid UUID NOT NULL, -- guid of the game copy (admin or creator)
    name VARCHAR(100) NOT NULL,
    description TEXT,
    createdOn TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    createdBy UUID NOT NULL, -- guid of the user who created the treasure
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
    -- Note: gameGuid and gameCopyGuid should reference the appropriate dungeon and game copy tables
);
