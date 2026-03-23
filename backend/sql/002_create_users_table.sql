-- Migration: Create users table for TDOFJ
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    fname VARCHAR(50) NOT NULL,
    lname VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    is_active BOOLEAN NOT NULL DEFAULT FALSE,
    createddate TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    activateddate TIMESTAMPTZ,
    activatedby UUID,
    CONSTRAINT uq_users_guid UNIQUE (guid)
);

-- Index for quick lookup by guid
CREATE INDEX IF NOT EXISTS idx_users_guid ON users(guid);
