const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getComments,
  addComment
} = require("../controllers/commentController");

router.route("/:postId")
  .get(getComments)
  .post(protect,addComment);

module.exports = router;