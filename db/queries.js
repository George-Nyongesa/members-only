const pool = require("./pool");

/**
 * Insert a new user. `isAdmin` defaults to false unless explicitly passed true
 * (used by the sign-up form's "Is Admin?" testing checkbox).
 */
async function createUser({ firstName, lastName, email, hashedPassword, isAdmin = false }) {
  const { rows } = await pool.query(
    `INSERT INTO users (first_name, last_name, email, password, is_admin)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, first_name, last_name, email, is_member, is_admin`,
    [firstName, lastName, email, hashedPassword, isAdmin]
  );
  return rows[0];
}

async function getUserByEmail(email) {
  const { rows } = await pool.query(`SELECT * FROM users WHERE email = $1`, [email]);
  return rows[0];
}

async function getUserById(id) {
  const { rows } = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return rows[0];
}

/** Promote a user to Member status (set is_member = true). */
async function setMembership(userId) {
  const { rows } = await pool.query(
    `UPDATE users SET is_member = TRUE WHERE id = $1 RETURNING id, is_member`,
    [userId]
  );
  return rows[0];
}

/** Promote a user to Admin status (set is_admin = true). */
async function setAdminStatus(userId) {
  const { rows } = await pool.query(
    `UPDATE users SET is_admin = TRUE WHERE id = $1 RETURNING id, is_admin`,
    [userId]
  );
  return rows[0];
}

/** Create a new message linked to the authoring user's id. */
async function createMessage({ title, text, userId }) {
  const { rows } = await pool.query(
    `INSERT INTO messages (title, text, user_id)
     VALUES ($1, $2, $3)
     RETURNING id, title, text, timestamp, user_id`,
    [title, text, userId]
  );
  return rows[0];
}

/**
 * Fetch all messages, newest first, joined with the author's first and
 * last name. The controller/view decides whether to actually reveal
 * author/date info based on the viewer's role.
 */
async function getAllMessages() {
  const { rows } = await pool.query(
    `SELECT
       messages.id,
       messages.title,
       messages.text,
       messages.timestamp,
       users.first_name AS author_first_name,
       users.last_name  AS author_last_name
     FROM messages
     JOIN users ON messages.user_id = users.id
     ORDER BY messages.timestamp DESC`
  );
  return rows;
}

async function deleteMessage(id) {
  await pool.query(`DELETE FROM messages WHERE id = $1`, [id]);
}

module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  setMembership,
  setAdminStatus,
  createMessage,
  getAllMessages,
  deleteMessage,
};
