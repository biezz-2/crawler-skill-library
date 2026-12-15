ALTER TABLE csl.submissions ADD COLUMN IF NOT EXISTS drive_folder TEXT;
ALTER TABLE csl.submissions ADD COLUMN IF NOT EXISTS drive_stage TEXT NOT NULL DEFAULT '01-quarantine';
ALTER TABLE csl.submissions ADD COLUMN IF NOT EXISTS skill_sha256 TEXT;
ALTER TABLE csl.submissions ADD COLUMN IF NOT EXISTS shot_sha256 TEXT;
