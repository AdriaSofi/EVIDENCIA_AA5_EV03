const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');

router.post('/crear', postController.createPost);
router.get('/', postController.getPosts);

module.exports = router;
