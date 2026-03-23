-- Table for doors in games
CREATE TABLE door (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    gameGuid UUID NOT NULL, -- guid of the dungeon (admin or creator)
    gameCopyGuid UUID NOT NULL, -- guid of the game copy (admin or creator)
    isLocked BOOLEAN NOT NULL DEFAULT FALSE,
    pickValue INTEGER, -- value required to pick the lock
    keyId UUID, -- guid of the key item (if any)
    description TEXT,
    trapDescription TEXT, -- description of the trap (if any)
    CONSTRAINT fk_keyId FOREIGN KEY (keyId) REFERENCES item(guid)
    -- Note: gameGuid and gameCopyGuid should reference the appropriate dungeon and game copy tables
);
