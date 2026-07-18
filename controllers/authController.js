const bcrypt = require("bcryptjs");
const passport = require("passport");
const { body, validationResult } = require("express-validator");
const { createUser, getUserByEmail, setMembership } = require("../db/queries");

// ---------------------------------------------------------------------------
// Sign up
// ---------------------------------------------------------------------------

const validateSignUp = [
  body("firstName").trim().notEmpty().withMessage("First name is required.").escape(),
  body("lastName").trim().notEmpty().withMessage("Last name is required.").escape(),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Enter a valid email address.")
    .normalizeEmail()
    .custom(async (email) => {
      const existing = await getUserByEmail(email);
      if (existing) {
        throw new Error("That email is already registered.");
      }
      return true;
    }),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Password must be at least 6 characters long."),
  body("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match.");
    }
    return true;
  }),
];

function getSignUp(req, res) {
  res.render("sign-up", {
    title: "Sign Up",
    errors: [],
    formData: {},
  });
}

const postSignUp = [
  ...validateSignUp,
  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render("sign-up", {
        title: "Sign Up",
        errors: errors.array(),
        formData: req.body,
      });
    }

    try {
      const { firstName, lastName, email, password } = req.body;
      const isAdmin = req.body.isAdmin === "on"; // checkbox value

      const hashedPassword = await bcrypt.hash(password, 10);

      await createUser({
        firstName,
        lastName,
        email,
        hashedPassword,
        isAdmin,
      });

      res.redirect("/log-in");
    } catch (err) {
      next(err);
    }
  },
];

// ---------------------------------------------------------------------------
// Log in
// ---------------------------------------------------------------------------

function getLogIn(req, res) {
  res.render("log-in", { title: "Log In", error: null });
}

function postLogIn(req, res, next) {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);
    if (!user) {
      return res.status(401).render("log-in", {
        title: "Log In",
        error: info?.message || "Incorrect email or password.",
      });
    }
    req.logIn(user, (err) => {
      if (err) return next(err);
      
      // Force Express to wait until Neon confirms the session is saved
      req.session.save((err) => {
        if (err) return next(err);
        return res.redirect("/");
      });
    });
  })(req, res, next);
}

// ---------------------------------------------------------------------------
// Log out
// ---------------------------------------------------------------------------

function getLogOut(req, res, next) {
  req.logout((err) => {
    if (err) return next(err);
    res.redirect("/");
  });
}

// ---------------------------------------------------------------------------
// Join the club (become a Member)
// ---------------------------------------------------------------------------

function getJoinClub(req, res) {
  res.render("join-club", { title: "Join the Club", error: null });
}

async function postJoinClub(req, res, next) {
  try {
    const { passcode } = req.body;

    if (passcode !== process.env.CLUB_PASSCODE) {
      return res.status(400).render("join-club", {
        title: "Join the Club",
        error: "Incorrect passcode. Try again.",
      });
    }

    await setMembership(req.user.id);

    // Keep the session's user object in sync so the UI updates immediately.
    req.user.is_member = true;

    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getSignUp,
  postSignUp,
  getLogIn,
  postLogIn,
  getLogOut,
  getJoinClub,
  postJoinClub,
};
