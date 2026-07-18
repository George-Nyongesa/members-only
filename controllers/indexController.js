const { getAllMessages } = require("../db/queries");

async function getIndex(req, res, next) {
  try {
    const messages = await getAllMessages();
    res.render("index", {
      title: "Members Only",
      messages,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getIndex };
