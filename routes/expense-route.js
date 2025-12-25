const express = require('express');
const expenseController = require('../controllers/expense-controller');
const router = express.Router();

router.post('/add', expenseController.createExpense);  
router.get('/get', expenseController.getAllExpense);
router.get('/get/:id', expenseController.getExpenseById);
router.put('/update/:id', expenseController.updateExpense);
router.delete('/delete/:id', expenseController.deleteExpense);

module.exports = router;