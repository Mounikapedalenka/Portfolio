
const express = require("express");
const router = express.Router();

const { submitContact } = require("../controllers/contactcontroller");

router.post("/", submitContact);

module.exports = router;
