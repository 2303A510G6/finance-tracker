// db.js
let records = []; 

const db = {
  insert: async (data) => {
    const newRecord = { id: records.length + 1, ...data };
    records.push(newRecord);
    return newRecord;
  },
  getDashboard: async () => {
    const totalExpenses = records.filter(r => r.type === 'expense').reduce((s, r) => s + r.amount, 0);
    const totalIncome = records.filter(r => r.type === 'income').reduce((s, r) => s + r.amount, 0);
    return { totalExpenses, totalIncome, balance: totalIncome - totalExpenses };
  },
  clear: async () => { records = []; }
};

module.exports = db;