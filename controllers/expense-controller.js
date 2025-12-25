const expenseModel = require('../models/expense-model');

const createExpense = async (req, res) => {
  try {
    const expense = await expenseModel.create(req.body);    
    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create expense' });
  }     
};

const getAllExpense = async (req, res) => {
  try {
    const expense = await expenseModel.findAll();    
    res.status(200).json(expense);
  } catch (error) {
    res.status(500).json({ error: 'Failed to retrieve expense' });
  }     
};
const getExpenseById= async (req, res) => {
  try {
    const expense = await expenseModel.findByPk(req.params.id);     
    if (expense) {
      res.status(200).json(expense);
    } else {
      res.status(404).json({ error: 'Expense not found' });
    }   
    } catch (error) {       
    res.status(500).json({ error: 'Failed to retrieve expense' });
  } 
};
const updateExpense = async (req, res) => {
  try {
    const [updated] = await expenseModel.update(req.body, {     
        where: { id: req.params.id }                
    });
    if (updated) {
      const updatedExpense = await expenseModel.findByPk(req.params.id);        
        res.status(200).json(updatedExpense);
    } else {
        res.status(404).json({ error: 'Expense not found' });
    }
    } catch (error) {   
    res.status(500).json({ error: 'Failed to update expense' });
  }
};
const deleteExpense = async (req, res) => {
  try {     
    const deleted = await expenseModel.destroy({    
        where: { id: req.params.id }
    });
    if (deleted) {
        res.status(200).send('Expense is deleted with id ' + req.params.id);     
    } else {
        res.status(404).json({ error: 'Expense not found' });
    }
    } catch (error) {
    res.status(500).json({ error: 'Failed to delete expense' });
  } 
};

module.exports = {
  createExpense,
  getAllExpense,
  getExpenseById,
  updateExpense,
  deleteExpense
};