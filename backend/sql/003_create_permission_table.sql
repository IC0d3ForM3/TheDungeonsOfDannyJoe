-- Permission table creation

CREATE TABLE permission (
    id SERIAL PRIMARY KEY,
    guid UUID NOT NULL DEFAULT gen_random_uuid(),
    userguid UUID NOT NULL,
    isCreator BOOLEAN NOT NULL DEFAULT FALSE,
    isAdmin BOOLEAN NOT NULL DEFAULT FALSE,
    isMasterAdmin BOOLEAN NOT NULL DEFAULT FALSE,
    isSupperAdmin BOOLEAN NOT NULL DEFAULT FALSE,
    isSusppended BOOLEAN NOT NULL DEFAULT FALSE,
    CONSTRAINT fk_userguid FOREIGN KEY (userguid) REFERENCES users(guid)
);

-- Trigger to enforce only one master admin
CREATE OR REPLACE FUNCTION enforce_single_master_admin()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.isMasterAdmin THEN
        IF EXISTS (SELECT 1 FROM permission WHERE isMasterAdmin = TRUE) THEN
            RAISE EXCEPTION 'Only one master admin is allowed.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_single_master_admin ON permission;
CREATE TRIGGER trg_single_master_admin
BEFORE INSERT OR UPDATE ON permission
FOR EACH ROW EXECUTE FUNCTION enforce_single_master_admin();

-- Note: The unique_master_admin constraint attempts to enforce only one master admin, but this is best handled with a trigger for reliability.
