-- Table for traps in games
CREATE TABLE trap (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    gameGuid UUID NOT NULL, -- guid of the dungeon (admin or creator)
    gameCopyGuid UUID NOT NULL, -- guid of the game copy (admin or creator)
    treasureId UUID, -- guid of the treasure the trap is in (optional)
    description TEXT,
    disarmValue INTEGER, -- value required to disarm the trap
    spGained INTEGER, -- SP gained for disarming or triggering
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_treasureId FOREIGN KEY (treasureId) REFERENCES treasure(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
    -- Note: gameGuid and gameCopyGuid should reference the appropriate dungeon and game copy tables
);
