INSERT INTO views (name, "key", url, createdAt, updatedAt) VALUES ('Dashboard','dashboard','/dashboard', GETDATE(), GETDATE());
INSERT INTO views (name, "key", url, createdAt, updatedAt) VALUES ('Usuarios','user','/user', GETDATE(), GETDATE());
INSERT INTO views (name, "key", url, createdAt, updatedAt) VALUES ('Roles','role','/role', GETDATE(), GETDATE());
INSERT INTO views (name, "key", url, createdAt, updatedAt) VALUES ('Vistas','view','/view', GETDATE(), GETDATE());
INSERT INTO views (name, "key", url, createdAt, updatedAt) VALUES ('Descatamentos','detachment','/detachment', GETDATE(), GETDATE());
INSERT INTO views (name, "key", url, createdAt, updatedAt) VALUES ('Detenidos','arrested','/arrested', GETDATE(), GETDATE());

// add all roles new views
INSERT INTO role_views (roleId, viewId, canView, canEdit)
SELECT r.id, v.id, 0, 0
FROM roles r
CROSS JOIN views v
WHERE v.[key] = 'arrested';
