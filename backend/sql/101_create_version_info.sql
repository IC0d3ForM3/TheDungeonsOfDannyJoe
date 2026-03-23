-- Table to track version and publish info
CREATE TABLE IF NOT EXISTS version_info (
    id SERIAL PRIMARY KEY,
    vs_number VARCHAR(10) NOT NULL,
    last_published_date TIMESTAMPTZ NOT NULL,
    last_published_by UUID NOT NULL
);

-- Insert initial version row
INSERT INTO version_info (vs_number, last_published_date, last_published_by)
VALUES ('.01', NOW(), '<USER_GUID>');
