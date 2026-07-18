const { body, validationResult } = require("express-validator");
const { createMessage, deleteMessage } = require("../db/queries");

// ---------------------------------------------------------------------------
// New message
// ---------------------------------------------------------------------------

const validateMessage = [
  body("title")
    .trim()
    .notEmpty()
    .withMessage("Title is required.")
    .isLength({ max: 255 })
    .withMessage("Title must be under 255 characters.")
    .escape(),
  body("text")
    .trim()
    .notEmpty()
    .withMessage("Message text is required.")
    .escape(),
];

function getNewMessage(req, res) {
  res.render("new-message", { title: "New Message", errors: [], formData: {} });
}

const postNewMessage = [
  ...validateMessage,
  async (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).render("new-message", {
        title: "New Message",
        errors: errors.array(),
        formData: req.body,
      });
    }

    try {
      const { title, text } = req.body;
      await createMessage({ title, text, userId: req.user.id });
      res.redirect("/");
    } catch (err) {
      next(err);
    }
  },
];

// ---------------------------------------------------------------------------
// Delete message (admin only - route also guarded by ensureAdmin middleware)
// ---------------------------------------------------------------------------

async function postDeleteMessage(req, res, next) {
  try {
    await deleteMessage(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
}

module.exports = { getNewMessage, postNewMessage, postDeleteMessage };
