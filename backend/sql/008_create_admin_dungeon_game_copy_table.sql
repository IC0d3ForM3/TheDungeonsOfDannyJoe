-- Table for admin dungeon game copies (user plays admin dungeon)
CREATE TABLE admin_dungeon_game_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    adminDungeonGuid UUID NOT NULL, -- guid of the admin_dungeon row
    userguid UUID NOT NULL,
    dungeonJson JSONB NOT NULL,
    startedOn TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    lastPlayed TIMESTAMP,
    CONSTRAINT fk_adminDungeonGuid FOREIGN KEY (adminDungeonGuid) REFERENCES admin_dungeon(guid),
    CONSTRAINT fk_userguid FOREIGN KEY (userguid) REFERENCES users(guid)
);
