CREATE TABLE IF NOT EXISTS game_child_profiles (
 child_id text PRIMARY KEY, parent_id text NOT NULL,
 profile jsonb NOT NULL, updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS game_attempts (
 event_id text PRIMARY KEY, child_id text NOT NULL REFERENCES game_child_profiles(child_id),
 level_id text NOT NULL, question_id text NOT NULL, happened_at bigint NOT NULL,
 event jsonb NOT NULL
);
CREATE INDEX IF NOT EXISTS game_attempts_child ON game_attempts(child_id, happened_at);
CREATE TABLE IF NOT EXISTS game_rewards (
 child_id text NOT NULL REFERENCES game_child_profiles(child_id), level_id text NOT NULL,
 run_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(child_id, level_id)
);
CREATE TABLE IF NOT EXISTS game_level_run_completions (
 child_id text NOT NULL REFERENCES game_child_profiles(child_id), level_id text NOT NULL,
 policy_version int NOT NULL DEFAULT 1, run_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(child_id,level_id,run_id)
);
ALTER TABLE game_level_run_completions ADD COLUMN IF NOT EXISTS policy_version int NOT NULL DEFAULT 1;
CREATE TABLE IF NOT EXISTS game_campaign_cycle_rewards (
 child_id text NOT NULL REFERENCES game_child_profiles(child_id), level_id text NOT NULL,
 policy_version int NOT NULL, run_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(child_id,level_id,policy_version)
);
CREATE TABLE IF NOT EXISTS game_campaign_replay_cycles (
 child_id text NOT NULL REFERENCES game_child_profiles(child_id), level_id text NOT NULL,
 policy_version int NOT NULL, cycle_number int NOT NULL CHECK(cycle_number > 0),
 run_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(child_id,level_id,policy_version,cycle_number)
);

CREATE TABLE IF NOT EXISTS game_quest_rewards (
 child_id text NOT NULL REFERENCES game_child_profiles(child_id), quest_id text NOT NULL,
 run_id text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(child_id,quest_id)
);

-- Non-destructive upgrade of the original single-profile schema.
ALTER TABLE game_child_profiles DROP CONSTRAINT IF EXISTS game_child_profiles_parent_id_key;
CREATE INDEX IF NOT EXISTS game_child_profiles_parent ON game_child_profiles(parent_id);
CREATE TABLE IF NOT EXISTS game_deleted_profiles (
 child_id text PRIMARY KEY, parent_id text NOT NULL, deleted_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE game_child_profiles ADD COLUMN IF NOT EXISTS guest_source_id text;
CREATE UNIQUE INDEX IF NOT EXISTS game_child_profiles_guest_import ON game_child_profiles(parent_id,guest_source_id) WHERE guest_source_id IS NOT NULL;

-- ============================================================================
-- PHASE 2 SCHEMA EXTENSIONS: Content Bank, Versioning, Admin, Ingestion, Exams
-- ============================================================================

-- 1. Sáu vùng canonical Lớp 1
CREATE TABLE IF NOT EXISTS game_region_catalogs (
  region_id text PRIMARY KEY,
  name_vi text NOT NULL,
  total_core_levels int NOT NULL DEFAULT 10,
  is_active boolean NOT NULL DEFAULT false,
  order_index int NOT NULL
);

-- 2. Ngân hàng bài học & câu hỏi (Blueprints)
CREATE TABLE IF NOT EXISTS game_blueprints (
  blueprint_id text PRIMARY KEY,
  region_id text NOT NULL REFERENCES game_region_catalogs(region_id),
  mechanic_type text NOT NULL,
  lifecycle_status text NOT NULL DEFAULT 'draft',
  active_version_id text,
  source_type text NOT NULL DEFAULT 'manual',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_blueprints_region_status ON game_blueprints(region_id, lifecycle_status);

-- 3. Các phiên bản bất biến của Blueprint (Immutable Blueprint Versions)
CREATE TABLE IF NOT EXISTS game_blueprint_versions (
  version_id text PRIMARY KEY,
  blueprint_id text NOT NULL REFERENCES game_blueprints(blueprint_id),
  version_number int NOT NULL,
  cognitive_level int NOT NULL,
  cognitive_label_vi text NOT NULL,
  symbol text NOT NULL,
  target_skill_id text NOT NULL,
  topic text NOT NULL,
  topic_number int NOT NULL,
  name_vi text NOT NULL,
  question_prompt_vi text NOT NULL,
  gameplay_payload jsonb NOT NULL,
  deterministic_validation jsonb NOT NULL,
  star_thresholds jsonb NOT NULL,
  audio_prompt_vi text,
  checksum text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (blueprint_id, version_number)
);
ALTER TABLE game_blueprint_versions ADD COLUMN IF NOT EXISTS campaign_config jsonb NOT NULL DEFAULT '{}'::jsonb;

-- 4. Vị trí trên Level Path của từng vùng (Placements)
CREATE TABLE IF NOT EXISTS game_level_placements (
  placement_id text PRIMARY KEY,
  region_id text NOT NULL REFERENCES game_region_catalogs(region_id),
  order_index int NOT NULL,
  blueprint_id text NOT NULL REFERENCES game_blueprints(blueprint_id),
  is_boss boolean NOT NULL DEFAULT false,
  prerequisite_placement_id text,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (region_id, order_index)
);

-- 5. Cây kỹ năng SGK Kết nối tri thức Lớp 1 (Curriculum Nodes)
CREATE TABLE IF NOT EXISTS game_curriculum_nodes (
  node_id text PRIMARY KEY,
  region_id text NOT NULL REFERENCES game_region_catalogs(region_id),
  grade_level int NOT NULL DEFAULT 1,
  topic_number int NOT NULL,
  topic_name_vi text NOT NULL,
  target_skill_id text NOT NULL,
  skill_name_vi text NOT NULL,
  is_verified boolean NOT NULL DEFAULT true
);

-- 6. Quản trị viên & Phân quyền (Admin Memberships & Audit Logs)
CREATE TABLE IF NOT EXISTS admin_memberships (
  user_id text PRIMARY KEY,
  role text NOT NULL DEFAULT 'editor',
  mfa_enabled boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  log_id text PRIMARY KEY,
  user_id text NOT NULL,
  action text NOT NULL,
  target_type text NOT NULL,
  target_id text NOT NULL,
  details jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON admin_audit_logs(user_id, created_at);

-- 7. Quản lý tác vụ nạp tài liệu trường học (OCR Ingestion Jobs & Questions)
CREATE TABLE IF NOT EXISTS admin_ingestion_jobs (
  job_id text PRIMARY KEY,
  user_id text NOT NULL,
  original_filename text NOT NULL,
  file_type text NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  source_r2_key text,
  page_count int DEFAULT 1,
  confidence_avg numeric(4,3),
  cleanup_status text NOT NULL DEFAULT 'retained',
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_ingestion_questions (
  question_id text PRIMARY KEY,
  job_id text NOT NULL REFERENCES admin_ingestion_jobs(job_id) ON DELETE CASCADE,
  page_index int NOT NULL DEFAULT 0,
  bounding_box jsonb,
  raw_question_vi text NOT NULL,
  confidence_score numeric(4,3),
  suggested_mechanic text,
  suggested_cognitive_level int,
  extracted_payload jsonb NOT NULL,
  validation_result jsonb NOT NULL,
  disposition text NOT NULL DEFAULT 'pending',
  blueprint_id text REFERENCES game_blueprints(blueprint_id),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 8. Durable Worker Queue (Job Outbox)
CREATE TABLE IF NOT EXISTS admin_job_outbox (
  task_id text PRIMARY KEY,
  task_type text NOT NULL,
  payload jsonb NOT NULL,
  status text NOT NULL DEFAULT 'queued',
  retry_count int NOT NULL DEFAULT 0,
  max_retries int NOT NULL DEFAULT 3,
  next_attempt_at timestamptz NOT NULL DEFAULT now(),
  idempotency_key text UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 9. Quản lý Bộ Đề Thi & Hòm Thư Học Sinh (Exam Quests & Assignments)
CREATE TABLE IF NOT EXISTS game_exams (
  exam_id text PRIMARY KEY,
  title_vi text NOT NULL,
  description_vi text,
  grade_level int NOT NULL DEFAULT 1,
  status text NOT NULL DEFAULT 'draft',
  active_version_id text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS game_exam_versions (
  exam_version_id text PRIMARY KEY,
  exam_id text NOT NULL REFERENCES game_exams(exam_id),
  version_number int NOT NULL,
  reward_config jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (exam_id, version_number)
);

CREATE TABLE IF NOT EXISTS game_exam_items (
  item_id text PRIMARY KEY,
  exam_version_id text NOT NULL REFERENCES game_exam_versions(exam_version_id),
  order_index int NOT NULL,
  blueprint_version_id text NOT NULL REFERENCES game_blueprint_versions(version_id),
  UNIQUE (exam_version_id, order_index)
);

CREATE TABLE IF NOT EXISTS game_exam_dispatches (
  dispatch_id text PRIMARY KEY,
  exam_version_id text NOT NULL REFERENCES game_exam_versions(exam_version_id),
  dispatch_key text UNIQUE NOT NULL,
  audience_type text NOT NULL DEFAULT 'all',
  dispatched_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS game_exam_assignments (
  assignment_id text PRIMARY KEY,
  dispatch_id text NOT NULL REFERENCES game_exam_dispatches(dispatch_id),
  child_id text NOT NULL REFERENCES game_child_profiles(child_id),
  exam_version_id text NOT NULL REFERENCES game_exam_versions(exam_version_id),
  status text NOT NULL DEFAULT 'unread',
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (dispatch_id, child_id)
);
CREATE INDEX IF NOT EXISTS idx_exam_assignments_child ON game_exam_assignments(child_id, status);

CREATE TABLE IF NOT EXISTS game_exam_runs (
  run_id text PRIMARY KEY,
  assignment_id text NOT NULL REFERENCES game_exam_assignments(assignment_id),
  child_id text NOT NULL REFERENCES game_child_profiles(child_id),
  mode text NOT NULL DEFAULT 'first',
  score int NOT NULL DEFAULT 0,
  total_items int NOT NULL,
  correct_count int NOT NULL DEFAULT 0,
  active_duration_sec int NOT NULL DEFAULT 0,
  completed_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS game_exam_responses (
  response_id text PRIMARY KEY,
  run_id text NOT NULL REFERENCES game_exam_runs(run_id),
  item_id text NOT NULL REFERENCES game_exam_items(item_id),
  child_id text NOT NULL REFERENCES game_child_profiles(child_id),
  answer text,
  is_correct boolean NOT NULL,
  time_spent_ms int NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS game_exam_rewards (
  award_id text PRIMARY KEY,
  assignment_id text NOT NULL REFERENCES game_exam_assignments(assignment_id),
  child_id text NOT NULL REFERENCES game_child_profiles(child_id),
  stars_awarded int NOT NULL DEFAULT 0,
  acorns_awarded int NOT NULL DEFAULT 0,
  badge_awarded text,
  awarded_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (assignment_id)
);

-- Mở rộng bảng game_attempts cho Phase 2
ALTER TABLE game_attempts ADD COLUMN IF NOT EXISTS run_mode text DEFAULT 'campaign';
ALTER TABLE game_attempts ADD COLUMN IF NOT EXISTS blueprint_version_id text;

-- Voice policy: published immutable revisions + one separately saved draft.
CREATE TABLE IF NOT EXISTS voice_setting_versions (
  revision text PRIMARY KEY,
  policy jsonb NOT NULL,
  changed_by text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS voice_settings (
  id int PRIMARY KEY CHECK (id = 1),
  active_revision text REFERENCES voice_setting_versions(revision),
  draft jsonb NOT NULL,
  draft_version int NOT NULL DEFAULT 0
);

ALTER TABLE voice_setting_versions ADD COLUMN IF NOT EXISTS retired_at TIMESTAMPTZ;

-- Phase 2 completion: session-bound MFA, preview evidence, leased document queue, exam proof.
CREATE TABLE IF NOT EXISTS admin_mfa_factors (
 user_id text PRIMARY KEY REFERENCES admin_memberships(user_id) ON DELETE CASCADE,
 encrypted_secret text NOT NULL, verified boolean NOT NULL DEFAULT false,
 recovery_hashes jsonb NOT NULL DEFAULT '[]', last_counter bigint NOT NULL DEFAULT -1,
 failed_attempts int NOT NULL DEFAULT 0, locked_until timestamptz,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS admin_mfa_grants (
 user_id text NOT NULL REFERENCES admin_mfa_factors(user_id) ON DELETE CASCADE,
 session_hash text NOT NULL, expires_at timestamptz NOT NULL,
 PRIMARY KEY(user_id,session_hash)
);
CREATE TABLE IF NOT EXISTS admin_preview_sessions (
 session_id text PRIMARY KEY, user_id text NOT NULL, session_hash text NOT NULL,
 version_id text NOT NULL REFERENCES game_blueprint_versions(version_id),
 content_hash text NOT NULL, runtime_revision text NOT NULL,
 expires_at timestamptz NOT NULL, accepted_at timestamptz
);
ALTER TABLE admin_ingestion_jobs ADD COLUMN IF NOT EXISTS synthetic boolean NOT NULL DEFAULT false;
ALTER TABLE admin_ingestion_jobs ADD COLUMN IF NOT EXISTS error_code text;
ALTER TABLE admin_ingestion_jobs ADD COLUMN IF NOT EXISTS source_sha256 text;
ALTER TABLE admin_ingestion_jobs ADD COLUMN IF NOT EXISTS source_size int;
CREATE TABLE IF NOT EXISTS admin_source_objects (
 object_key text PRIMARY KEY, job_id text NOT NULL REFERENCES admin_ingestion_jobs(job_id),
 kind text NOT NULL, sha256 text NOT NULL, deleted_at timestamptz, verified_absent_at timestamptz
);
ALTER TABLE admin_job_outbox ADD COLUMN IF NOT EXISTS lease_until timestamptz;
ALTER TABLE admin_job_outbox ADD COLUMN IF NOT EXISTS lease_token text;
ALTER TABLE admin_job_outbox ADD COLUMN IF NOT EXISTS last_error text;
ALTER TABLE game_exam_runs ADD COLUMN IF NOT EXISTS state text NOT NULL DEFAULT 'completed';
ALTER TABLE game_exam_runs ADD COLUMN IF NOT EXISTS started_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE game_exam_runs ADD COLUMN IF NOT EXISTS required_item_ids jsonb;
CREATE UNIQUE INDEX IF NOT EXISTS idx_exam_response_item ON game_exam_responses(run_id,item_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_exam_first_run ON game_exam_runs(assignment_id) WHERE mode='first';

ALTER TABLE admin_ingestion_jobs ADD COLUMN IF NOT EXISTS upload_expires_at timestamptz;
ALTER TABLE game_exam_dispatches ADD COLUMN IF NOT EXISTS request_hash text;

ALTER TABLE game_exam_runs ADD COLUMN IF NOT EXISTS carry_forward jsonb NOT NULL DEFAULT '{}';

-- Grade metadata on immutable content revisions; existing content is Grade 1.
ALTER TABLE game_blueprint_versions ADD COLUMN IF NOT EXISTS grade_level int NOT NULL DEFAULT 1 CHECK (grade_level BETWEEN 1 AND 5);

-- Each island belongs to its configured grade; existing six islands are Grade 1.
ALTER TABLE game_region_catalogs ADD COLUMN IF NOT EXISTS grade_level int NOT NULL DEFAULT 1 CHECK (grade_level BETWEEN 1 AND 5);

-- System-wide admin settings (Gemini API Key, OCR Model, etc.) stored in DB for zero-reboot updates
CREATE TABLE IF NOT EXISTS admin_system_settings (
  key text PRIMARY KEY,
  value text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by text
);

-- Admin-authored region map drafts. Immutable versions; draft and published pointers are independent.
CREATE TABLE IF NOT EXISTS game_region_map_versions (
 revision_id text PRIMARY KEY,
 region_id text NOT NULL REFERENCES game_region_catalogs(region_id),
 grade_level int NOT NULL CHECK (grade_level = 1),
 config jsonb NOT NULL,
 created_by text NOT NULL,
 created_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS game_region_map_heads (
 region_id text PRIMARY KEY REFERENCES game_region_catalogs(region_id),
 draft_revision_id text REFERENCES game_region_map_versions(revision_id),
 published_revision_id text REFERENCES game_region_map_versions(revision_id)
);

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

-- Map release is independent of region authoring, game lifecycle and child progress.
CREATE TABLE IF NOT EXISTS game_map_release_controls (
 region_id text PRIMARY KEY REFERENCES game_region_catalogs(region_id),
 grade_level int NOT NULL CHECK(grade_level BETWEEN 1 AND 5),
 is_open boolean NOT NULL, revision int NOT NULL DEFAULT 1,
 updated_by text NOT NULL, updated_at timestamptz NOT NULL DEFAULT now()
);

-- Stable Admin authoring-set provenance; immutable gameplay validators may strip authoring metadata.
CREATE TABLE IF NOT EXISTS game_authoring_set_entries (
 authoring_set text NOT NULL, station_code text NOT NULL, blueprint_id text NOT NULL REFERENCES game_blueprints(blueprint_id),
 created_at timestamptz NOT NULL DEFAULT now(), PRIMARY KEY(authoring_set,station_code), UNIQUE(authoring_set,blueprint_id)
);
