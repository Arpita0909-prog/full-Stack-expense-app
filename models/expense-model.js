const sequelize= require('../utils/db-connection');
const {DataTypes} = require('sequelize');

const Expense = sequelize.define('Expense',{
    id: {
        type:DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    Amount: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    Description: {
        type: DataTypes.STRING,
        allowNull:true
    },
    Category: {
        type: DataTypes.ENUM('food','transport','entertainment','shopping','bills','other'),
        allowNull: false
    },
    Date: {
        type: DataTypes.DATEONLY,
        allowNull:false
    }
})
module.exports = Expense
