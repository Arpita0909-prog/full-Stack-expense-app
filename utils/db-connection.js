const {Sequelize} = require('sequelize');
const sequelize = new Sequelize('expensedb','root','Arpita@1234',{
    host: 'localhost',
    dialect: 'mysql',
    logging: false
    
});

(async ()=>{
    try{
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
})();

module.exports = sequelize;