const express = require("express");
const router = express.Router();
const {
  createAuthor,
  getAllAuthors,
  getAuthorById,
  updateAuthor,
  deleteAuthor,
} = require("../controllers/authorController");

router.route("/").get(getAllAuthors).post(createAuthor);
router.route("/:id").get(getAuthorById).put(updateAuthor).delete(deleteAuthor);

module.exports = router;
