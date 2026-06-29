const express = require('express');
const router = express.Router();
const {
  submitContact,
  getContacts,
  deleteContact,
} = require('../controllers/contactController');
const { protect, authorize } = require('../middleware/auth');

router
  .route('/')
  .post(submitContact)
  .get(protect, authorize('admin'), getContacts);

router.route('/:id').delete(protect, authorize('admin'), deleteContact);

module.exports = router;
