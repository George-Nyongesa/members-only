const { Router } = require("express");
const {
  getNewMessage,
  postNewMessage,
  postDeleteMessage,
} = require("../controllers/messageController");
const { ensureLoggedIn, ensureAdmin } = require("../middleware/auth");

const router = Router();

router.get("/new-message", ensureLoggedIn, getNewMessage);
router.post("/new-message", ensureLoggedIn, postNewMessage);

router.post("/message/:id/delete", ensureLoggedIn, ensureAdmin, postDeleteMessage);

module.exports = router;
