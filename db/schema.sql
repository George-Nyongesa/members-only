-- ============================================================
-- Members Only - Database Schema
-- Run this once against your PostgreSQL database, e.g.:
--   psql -U postgres -d members_only -f db/schema.sql
-- ============================================================

DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id            SERIAL PRIMARY KEY,
  first_name    VARCHAR(50)  NOT NULL,
  last_name     VARCHAR(50)  NOT NULL,
  email         VARCHAR(255) NOT NULL UNIQUE,
  password      VARCHAR(255) NOT NULL,
  is_member     BOOLEAN      NOT NULL DEFAULT FALSE,
  is_admin      BOOLEAN      NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMP    NOT NULL DEFAULT NOW()
);

CREATE TABLE messages (
  id            SERIAL PRIMARY KEY,
  title         VARCHAR(255) NOT NULL,
  text          TEXT         NOT NULL,
  timestamp     TIMESTAMP    NOT NULL DEFAULT NOW(),
  user_id       INTEGER      NOT NULL REFERENCES users(id) ON DELETE CASCADE
);

-- Helpful index for the common "all messages, newest first" query
CREATE INDEX idx_messages_timestamp ON messages (timestamp DESC);
