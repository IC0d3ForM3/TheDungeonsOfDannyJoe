-- Table for dungeons created by users with isCreator access
CREATE TABLE creator_dungeon (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    CONSTRAINT uq_creator_dungeon_guid UNIQUE (guid),
    userid UUID NOT NULL, -- last user to update
    dungeonJson JSONB NOT NULL,
    state VARCHAR(32) NOT NULL CHECK (state IN ('inprogress', 'published', 'requestedToPublish', 'published')),
    isPublished BOOLEAN NOT NULL DEFAULT FALSE,
    lastPublishedDate TIMESTAMP,
    lastPublishedBy UUID,
    startPointGuid UUID,
    endPointGuid UUID,
    lifeTimeSP INTEGER NOT NULL,
    approvedBy UUID,
    approvedDate TIMESTAMP,
    CONSTRAINT fk_userid FOREIGN KEY (userid) REFERENCES users(guid),
    CONSTRAINT fk_lastPublishedBy FOREIGN KEY (lastPublishedBy) REFERENCES users(guid),
    CONSTRAINT fk_startPointGuid FOREIGN KEY (startPointGuid) REFERENCES creator_dungeon(guid),
    CONSTRAINT fk_endPointGuid FOREIGN KEY (endPointGuid) REFERENCES creator_dungeon(guid),
    CONSTRAINT fk_approvedBy FOREIGN KEY (approvedBy) REFERENCES users(guid)
);

-- Note: Only users with isCreator access should be allowed to create rows in this table. 'approvedBy' should reference a SupperAdmin.
