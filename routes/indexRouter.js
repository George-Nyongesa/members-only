const { Router } = require("express");
const { getIndex } = require("../controllers/indexController");

const router = Router();

router.get("/", getIndex);
router.post("/", getIndex); // homepage has no POST behavior of its own, but spec calls for GET & POST /

module.exports = router;
