-- Table for creator dungeon game copies (user plays creator dungeon)
CREATE TABLE creator_dungeon_game_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    creatorDungeonGuid UUID NOT NULL, -- guid of the creator_dungeon row
    userguid UUID NOT NULL,
    dungeonJson JSONB NOT NULL,
    startedOn TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    lastPlayed TIMESTAMP,
    CONSTRAINT fk_creatorDungeonGuid FOREIGN KEY (creatorDungeonGuid) REFERENCES creator_dungeon(guid),
    CONSTRAINT fk_userguid FOREIGN KEY (userguid) REFERENCES users(guid)
);
