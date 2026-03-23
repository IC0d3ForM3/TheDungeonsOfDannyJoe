-- Table for copies of player characters (PC) in game copies
CREATE TABLE player_character_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    originalPCGuid UUID NOT NULL, -- guid of the original player_character
    isAdminGame BOOLEAN NOT NULL, -- true if for admin dungeon game, false for creator dungeon game
    gameCopyGuid UUID NOT NULL, -- guid of the game copy (admin or creator)
    maxHP INTEGER NOT NULL,
    currentHP INTEGER NOT NULL,
    stAssignedSP INTEGER NOT NULL DEFAULT 0, -- Stamina assigned SP
    dfAssignedSP INTEGER NOT NULL DEFAULT 0, -- Defense assigned SP
    speedAssignedSP INTEGER NOT NULL DEFAULT 0,
    mindAssignedSP INTEGER NOT NULL DEFAULT 0,
    sneekAssignedSP INTEGER NOT NULL DEFAULT 0,
    actionEconamyAssignedSP INTEGER NOT NULL DEFAULT 0,
    magicAssignedSP INTEGER NOT NULL DEFAULT 0,
    lifeTimeSP INTEGER NOT NULL,
    currentSP INTEGER NOT NULL,
    CONSTRAINT fk_originalPCGuid FOREIGN KEY (originalPCGuid) REFERENCES player_character(guid)
    -- Note: gameCopyGuid should reference either admin_dungeon_game_copy(guid) or creator_dungeon_game_copy(guid) based on isAdminGame
);

-- Note: Enforce gameCopyGuid reference in application logic or with triggers if needed.
