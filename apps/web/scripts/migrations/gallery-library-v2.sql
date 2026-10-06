-- Additive gallery metadata migration. Never delete R2 objects or change game content.
CREATE TABLE IF NOT EXISTS admin_gallery_images (
 template_id text PRIMARY KEY,
 payload jsonb NOT NULL CHECK(jsonb_typeof(payload)='object')
);
CREATE TABLE IF NOT EXISTS admin_gallery_jobs (
 job_id text PRIMARY KEY,
 payload jsonb NOT NULL CHECK(jsonb_typeof(payload)='object')
);
CREATE TABLE IF NOT EXISTS admin_gallery_state (
 id integer PRIMARY KEY CHECK(id=1),
 active_job text REFERENCES admin_gallery_jobs(job_id),
 payload jsonb NOT NULL DEFAULT '{}'::jsonb
);
