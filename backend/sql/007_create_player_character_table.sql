-- Table for user-created Player Characters (PC)
CREATE TABLE player_character (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    CONSTRAINT uq_player_character_guid UNIQUE (guid),
    userguid UUID NOT NULL,
    name VARCHAR(100) NOT NULL,
    species VARCHAR(50),
    sex VARCHAR(20),
    height VARCHAR(20),
    ac INTEGER,
    startingHP INTEGER,
    st INTEGER, -- Stamina
    df INTEGER, -- Defense
    speed INTEGER,
    mind INTEGER,
    sneek INTEGER,
    actionEconamy INTEGER, -- AE
    magic INTEGER,
    description TEXT,
    image TEXT,
    comments TEXT,
    CONSTRAINT fk_userguid FOREIGN KEY (userguid) REFERENCES users(guid)
);
