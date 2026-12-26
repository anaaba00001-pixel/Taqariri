ALTER TABLE plans ADD COLUMN report_limit INTEGER NOT NULL DEFAULT 0;
ALTER TABLE plans ADD COLUMN folder_limit INTEGER NOT NULL DEFAULT 0;
ALTER TABLE plans ADD COLUMN cloud_reports INTEGER NOT NULL DEFAULT 0 CHECK(cloud_reports IN (0,1));
ALTER TABLE plans ADD COLUMN cloud_backups INTEGER NOT NULL DEFAULT 0 CHECK(cloud_backups IN (0,1));
ALTER TABLE plans ADD COLUMN cloud_images INTEGER NOT NULL DEFAULT 0 CHECK(cloud_images IN (0,1));

UPDATE plans SET report_limit=0,folder_limit=0,cloud_reports=0,cloud_backups=0,cloud_images=0 WHERE id='free';
UPDATE plans SET report_limit=100,folder_limit=20,cloud_reports=1,cloud_backups=1,cloud_images=1 WHERE id='monthly';
UPDATE plans SET report_limit=1000,folder_limit=100,cloud_reports=1,cloud_backups=1,cloud_images=1 WHERE id='yearly';

