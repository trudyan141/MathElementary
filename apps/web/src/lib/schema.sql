CREATE TABLE IF NOT EXISTS game_child_profiles (
 child_id text PRIMARY KEY, parent_id text NOT NULL UNIQUE,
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
