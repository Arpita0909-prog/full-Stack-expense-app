const express = require('express');
const app = express();
const port = 3000;

const database = require('./utils/db-connection');
const publicPath = require('path').join(__dirname, 'public');
const expenseRoutes = require('./routes/expense-route');
const cors = require('cors');

app.use(cors());
app.use(express.static(publicPath));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/expense',expenseRoutes);

app.get('/', (req, res) => {
  res.send('Hello World!');
});

database.sync({alter:true}).then(() => {
  app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
  });
}).catch((err) => {
  console.error('Unable to sync database:', err);
});