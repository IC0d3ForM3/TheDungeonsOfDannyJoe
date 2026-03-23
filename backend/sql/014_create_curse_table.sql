-- Table for curses
CREATE TABLE curse (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL,
    description TEXT,
    range VARCHAR(50),
    effect TEXT,
    damage INTEGER
);
