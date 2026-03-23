-- Trigger function to enforce only one isMasterAdmin
CREATE OR REPLACE FUNCTION enforce_single_master_admin()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.isMasterAdmin THEN
        IF EXISTS (
            SELECT 1 FROM permission WHERE isMasterAdmin = TRUE AND id <> NEW.id
        ) THEN
            RAISE EXCEPTION 'Only one isMasterAdmin allowed.';
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger for insert and update
CREATE TRIGGER trg_single_master_admin
BEFORE INSERT OR UPDATE ON permission
FOR EACH ROW EXECUTE FUNCTION enforce_single_master_admin();
