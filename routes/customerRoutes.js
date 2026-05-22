const express = require('express');
const router = express.Router();
const {
  getCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} = require('../controllers/customerController');
const { protect } = require('../middleware/authMiddleware');
const { customerRules, validate } = require('../middleware/validationMiddleware');

// All routes protected
router.use(protect);



router
  .route('/')
  .get(getCustomers)
  .post([...customerRules, validate], createCustomer);

router
  .route('/:id')
  .get(getCustomerById)
  .put([...customerRules, validate], updateCustomer)
  .delete(deleteCustomer);




module.exports = router;
