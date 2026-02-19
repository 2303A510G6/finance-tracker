const request = require('supertest');
const app = require('../server'); // We changed this from '../app' to '../server'
const db = require('../db');

describe('Finance Tracker Integration', () => {
  beforeEach(async () => {
    await db.clear(); 
  });

  test('Should insert records and return correct dashboard totals', async () => {
    await request(app).post('/api/records').send({ amount: 50, type: 'expense' });
    await request(app).post('/api/records').send({ amount: 1000, type: 'income' });

    const res = await request(app).get('/api/dashboard');
    
    expect(res.status).toBe(200);
    expect(res.body.totalExpenses).toBe(50);
    expect(res.body.balance).toBe(950);
  });
});