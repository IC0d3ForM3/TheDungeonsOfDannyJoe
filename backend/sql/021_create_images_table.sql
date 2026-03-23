-- 021_create_images_table.sql
-- Create a new table for storing image metadata
CREATE TABLE IF NOT EXISTS images (
    id SERIAL PRIMARY KEY,
    userguid UUID NOT NULL,
    imagestring VARCHAR(255) NOT NULL,
    type VARCHAR(16) NOT NULL CHECK (type IN ('image', 'sound')),
    dateadded TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);
