-- Table for dungeons created by MasterAdmin or SupperAdmin
CREATE TABLE admin_dungeon (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    CONSTRAINT uq_admin_dungeon_guid UNIQUE (guid),
    userid UUID NOT NULL, -- last user to update
    dungeonJson JSONB NOT NULL,
    isPublished BOOLEAN NOT NULL DEFAULT FALSE,
    lastPublishedDate TIMESTAMP,
    lastPublishedBy UUID,
    startPointGuid UUID,
    endPointGuid UUID,
    lifeTimeSP INTEGER NOT NULL,
    CONSTRAINT fk_userid FOREIGN KEY (userid) REFERENCES users(guid),
    CONSTRAINT fk_lastPublishedBy FOREIGN KEY (lastPublishedBy) REFERENCES users(guid),
    CONSTRAINT fk_startPointGuid FOREIGN KEY (startPointGuid) REFERENCES admin_dungeon(guid),
    CONSTRAINT fk_endPointGuid FOREIGN KEY (endPointGuid) REFERENCES admin_dungeon(guid)
);

-- Note: Only MasterAdmin or SupperAdmin should be allowed to create rows in this table. Enforce this in application logic or with a trigger if needed.
