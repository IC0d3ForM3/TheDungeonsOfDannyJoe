-- Table for monster copies (assigned to a game)
CREATE TABLE monster_copy (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    originalMonsterGuid UUID NOT NULL, -- guid of the original monster
    gameCopyGuid UUID NOT NULL, -- guid of the game copy (admin or creator)
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50),
    treasureId UUID,
    speed INTEGER,
    image TEXT,
    sound TEXT,
    isActive BOOLEAN NOT NULL DEFAULT TRUE,
    createdBy UUID NOT NULL,
    createdDate TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    isPublic BOOLEAN NOT NULL DEFAULT FALSE,
    ae INTEGER,
    numberOfAttacks INTEGER,
    damagePerAttack INTEGER,
    hp INTEGER,
    ac INTEGER,
    runAt INTEGER,
    spells JSONB,
    weapons JSONB,
    CONSTRAINT fk_originalMonsterGuid FOREIGN KEY (originalMonsterGuid) REFERENCES monster(guid),
    CONSTRAINT fk_gameCopyGuid FOREIGN KEY (gameCopyGuid) REFERENCES admin_dungeon_game_copy(guid),
    CONSTRAINT fk_treasureId FOREIGN KEY (treasureId) REFERENCES treasure(guid),
    CONSTRAINT fk_createdBy FOREIGN KEY (createdBy) REFERENCES users(guid)
);
