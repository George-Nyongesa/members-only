const { Router } = require("express");
const {
  getSignUp,
  postSignUp,
  getLogIn,
  postLogIn,
  getLogOut,
  getJoinClub,
  postJoinClub,
} = require("../controllers/authController");
const { ensureLoggedIn, ensureLoggedOut } = require("../middleware/auth");

const router = Router();

router.get("/sign-up", ensureLoggedOut, getSignUp);
router.post("/sign-up", ensureLoggedOut, postSignUp);

router.get("/log-in", ensureLoggedOut, getLogIn);
router.post("/log-in", ensureLoggedOut, postLogIn);

router.get("/log-out", getLogOut);

router.get("/join-club", ensureLoggedIn, getJoinClub);
router.post("/join-club", ensureLoggedIn, postJoinClub);

module.exports = router;
