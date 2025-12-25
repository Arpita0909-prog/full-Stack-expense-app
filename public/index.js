const apiUrl = 'http://localhost:3000/expense';

const expenseList = document.getElementById('expenseList');
const form = document.querySelector('form');

let editKey = null;

/* ================= ADD / UPDATE EXPENSE ================= */
form.addEventListener('submit', async function (e) {
    e.preventDefault();

    const Amount = document.getElementById('amount').value;
    const Description = document.getElementById('description').value;
    const Category = document.getElementById('category').value;
    const Date = document.getElementById('date').value;

    if (!Amount || !Category) return;

    const expense = { Amount, Description, Category, Date };

    try {
        if (editKey) {
            await updateExpense(editKey, expense);
            editKey = null;
        } else {
            const res = await axios.post(`${apiUrl}/add`, expense);
            addedExpenseToList(res.data);
        }
        form.reset();
    } catch (err) {
        console.log(err);
    }
});

/* ================= SHOW EXPENSE ================= */
function addedExpenseToList(expense) {
    expenseList.style.display = 'block';

    const expenseDiv = document.createElement('div');
    expenseDiv.id = expense.id;

    expenseDiv.innerHTML = `
        <p><strong>Amount:</strong> ${expense.Amount}</p>
        <p><strong>Description:</strong> ${expense.Description || ''}</p>
        <p><strong>Category:</strong> ${expense.Category}</p>
        <p><strong>Date:</strong> ${expense.Date || ''}</p>
        <button onclick="editExpense(${expense.id})">Edit</button><br/><br/>
        <button onclick="deleteExpense(${expense.id})">Delete</button>
        <hr>
    `;

    expenseList.appendChild(expenseDiv);
}

/* ================= FETCH ALL ================= */
async function fetchExpense() {
    try {
        const res = await axios.get(`${apiUrl}/get`);
        expenseList.innerHTML = '';
        res.data.forEach(expense => addedExpenseToList(expense));
    } catch (err) {
        console.error('Error fetching expenses:', err);
    }
}

/* ================= FETCH BY ID ================= */
async function getExpenseById(id) {
    try {
        const res = await axios.get(`${apiUrl}/get/${id}`);
        return res.data;
    } catch (err) {
        console.error('Error fetching expense:', err);
    }
}

/* ================= UPDATE ================= */
async function updateExpense(id, updatedData) {
    try {
        await axios.put(`${apiUrl}/update/${id}`, updatedData);

        const expenseDiv = document.getElementById(id);
        expenseDiv.innerHTML = `
            <p><strong>Amount:</strong> ${updatedData.Amount}</p>
            <p><strong>Description:</strong> ${updatedData.Description || ''}</p>
            <p><strong>Category:</strong> ${updatedData.Category}</p>
            <p><strong>Date:</strong> ${updatedData.Date || ''}</p>
            <button onclick="editExpense(${id})">Edit</button>
            <button onclick="deleteExpense(${id})">Delete</button>
            <hr>
        `;
    } catch (err) {
        console.error('Error updating expense:', err);
    }
}

/* ================= DELETE ================= */
async function deleteExpense(id) {
    try {
        await axios.delete(`${apiUrl}/delete/${id}`);
        const expenseDiv = document.getElementById(id);
        expenseList.removeChild(expenseDiv);
    } catch (err) {
        console.error('Error deleting expense:', err);
    }
}

/* ================= EDIT ================= */
function editExpense(id) {
    getExpenseById(id).then(expense => {
        if (expense) {
            document.getElementById('amount').value = expense.Amount;
            document.getElementById('description').value = expense.Description;
            document.getElementById('category').value = expense.Category;
            document.getElementById('date').value = expense.Date || '';
            editKey = id;
        }
    });
}

/* ================= INITIAL LOAD ================= */
fetchExpense();
