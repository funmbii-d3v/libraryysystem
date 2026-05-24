const express = require("express");
const router = express.Router();
const {
  createBook,
  getAllBooks,
  getBookById,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
} = require("../controllers/bookController");

router.route("/").get(getAllBooks).post(createBook);
router.route("/:id").get(getBookById).put(updateBook).delete(deleteBook);
router.post("/:id/borrow", borrowBook);
router.post("/:id/return", returnBook);

module.exports = router;
