import { test, expect } from '@playwright/test';

const API_BASE = 'https://gorest.co.in/public/v2';
const AUTH_TOKEN = 'f61af53eddbfc9fbda927658e32116332beced3229240f46126ad04f3f193bbb';

let createdUserId;

test.describe.serial('GoREST API - CRUD Operations', () => {

  // Step 1: Create a new user
  test.beforeAll(async ({ request }) => {
    const userPayload = {
      name: 'QA Automation User',
      email: `qa_${Date.now()}@mail.com`,
      gender: 'female',
      status: 'active',
    };

    const createRes = await request.post(`${API_BASE}/users`, {
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json',
      },
      data: userPayload,
    });

    expect(createRes.status()).toBe(201);
    const result = await createRes.json();
    console.log('New User Created:', result);

    createdUserId = result.id;
  });

  // Step 2: Retrieve user details
  test('Read user details', async ({ request }) => {
    const getRes = await request.get(`${API_BASE}/users/${createdUserId}`, {
      headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
    });

    expect(getRes.status()).toBe(200);
    const data = await getRes.json();
    console.log('User Data:', data);

    expect(data.id).toBe(createdUserId);
    expect(data.name).toMatch(/QA Automation/);
  });

  // Step 3: Update user details
  test('Modify user info', async ({ request }) => {
    const updateData = {
      name: 'QA User Updated',
      status: 'inactive',
    };

    const updateRes = await request.put(`${API_BASE}/users/${createdUserId}`, {
      headers: {
        Authorization: `Bearer ${AUTH_TOKEN}`,
        'Content-Type': 'application/json',
      },
      data: updateData,
    });

    expect(updateRes.status()).toBe(200);
    const updatedUser = await updateRes.json();
    console.log('Updated User:', updatedUser);

    expect(updatedUser.name).toBe(updateData.name);
    expect(updatedUser.status).toBe(updateData.status);
  });

  // Step 4: Delete user
  test.afterAll(async ({ request }) => {
    const delRes = await request.delete(`${API_BASE}/users/${createdUserId}`, {
      headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
    });

    expect(delRes.status()).toBe(204);
    console.log(`User with ID ${createdUserId} removed successfully`);
  });
});