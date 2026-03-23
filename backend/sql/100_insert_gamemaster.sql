-- Insert Gamemaster user
INSERT INTO users (username, password, fname, lname, email, is_active)
VALUES ('Gamemaster', 'paswrd', 'Danny', 'Weddle', 'djw@TDOD.com', TRUE)
RETURNING guid;

-- After running the above, use the returned guid to insert permissions
-- Replace <USER_GUID> with the actual guid value from the previous insert
INSERT INTO permission (userguid, isAdmin, isSupperAdmin, isMasterAdmin)
VALUES ('<USER_GUID>', TRUE, TRUE, TRUE);
