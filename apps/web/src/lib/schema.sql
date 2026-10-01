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
