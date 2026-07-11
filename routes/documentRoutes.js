const express = require('express');
const router = express.Router();
const documentController = require('../controllers/documentController');

router.get('/', documentController.home);
router.get('/new', documentController.newDocument);
router.get('/list', documentController.listDocuments);
router.post('/save', documentController.saveDocument);
router.get('/:id/duplicate', documentController.duplicateDocument);
router.get('/:id', documentController.showDocument);
router.get('/edit/:id', documentController.editDocument);
router.post('/update/:id', documentController.updateDocument);
router.delete('/delete/:id', documentController.deleteDocument);

module.exports = router;
