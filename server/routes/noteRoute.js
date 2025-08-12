const express = require('express');
const { postCreateNote, getAllNotes, getNoteById, putUpdateNote, deleteNote } = require('../controllers/noteController');

const router = express.Router();

router.route('/notes')
    .post(postCreateNote)
    .get(getAllNotes);

router.route('/notes/:id')
    .get(getNoteById)
    .put(putUpdateNote)
    .delete(deleteNote);

module.exports = router;