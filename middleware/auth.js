/** Only allow the request through if a user is logged in. */
function ensureLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  return res.redirect("/log-in");
}

/** Only allow the request through if a user is logged in AND is an admin. */
function ensureAdmin(req, res, next) {
  if (req.isAuthenticated() && req.user.is_admin) return next();
  return res.status(403).render("error", {
    title: "Forbidden",
    message: "You must be an admin to do that.",
  });
}

/** Redirect already-logged-in users away from guest-only pages (log-in / sign-up). */
function ensureLoggedOut(req, res, next) {
  if (req.isAuthenticated()) return res.redirect("/");
  return next();
}

module.exports = { ensureLoggedIn, ensureAdmin, ensureLoggedOut };
