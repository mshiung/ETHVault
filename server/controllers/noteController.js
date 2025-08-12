const asyncErrorHandler = require('../middlewares/helpers/asyncErrorHandler');
const ErrorHandler = require('../utils/errorHandler');

var notes = []; // Array of notes

function getLargestId() {
    // check for empty array
    if (notes.length === 0) {
        return 0;
    }

    // find and return largest id
    const ids = notes.map(item => item.id);
    return Math.max(...ids);
}

// Create Note
exports.postCreateNote = asyncErrorHandler(async (req, res, next) => {
    const note = { id: getLargestId() + 1, date: new Date() }
    notes.push(note)
    res.status(201).json({
        success: true,
        note
    });
});

// Get All Notes
exports.getAllNotes = asyncErrorHandler(async (req, res, next) => {
    res.status(200).json({
        success: true,
        notes: notes
    });
});

// Get Note By ID
exports.getNoteById = asyncErrorHandler(async (req, res, next) => {
    const note = notes.find(note => note.id === parseInt(req.params.id));

    if (!note) {
        return next(new ErrorHandler("Note Not Found ", 404));
    }

    res.status(200).json({
        success: true,
        note
    });
});

// Update Note
exports.putUpdateNote = asyncErrorHandler(async (req, res, next) => {
    const note = notes.find(note => note.id === parseInt(req.params.id));

    if (!note) {
        return next(new ErrorHandler("Note Not Found", 404));
    }

    note.date = new Date()

    res.status(200).json({
        success: true,
        note
    });
});

// Delete Note
exports.deleteNote = asyncErrorHandler(async (req, res, next) => {
    notes = notes.filter(note => note.id !== parseInt(req.params.id));
    res.status(200).json({
        success: true
    });
});

