const { test, expect } = require('@playwright/test');
const { create } = require('../handlers/create');
const User = require('../entities/User');
const { connectToDatabase } = require('../lib/database');

test.describe('Create User API', () => {
  test.beforeEach(async () => {
    await connectToDatabase();
  });


  const randomAlias = Math.floor(Math.random() * 100000);
  test('should create user successfully with valid data', async () => {
    
    const validUserData = {
      name: 'John Doe', 
      email: `john+${randomAlias}@example.com`,
      age: 30,
      address: '123 Main St',
      dob: '1993-01-01'
    };

    const event = {
      body: JSON.stringify(validUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(201);
    expect(body.success).toBe(true);
    expect(body.message).toBe('User created successfully');
    expect(body.data.name).toBe(validUserData.name);
    expect(body.data.email).toBe(validUserData.email);
    expect(body.data.age).toBe(validUserData.age);
    expect(body.data.address).toBe(validUserData.address);
  });

  test('should return 400 for invalid JSON', async () => {
    const event = {
      body: 'invalid json'
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Invalid JSON in request body');
  });

  test('should return validation error for missing name', async () => {
    const invalidUserData = {
      email: 'john@example.com',
      age: 30,
      address: '123 Main St',
      dob: '1993-01-01'
    };

    const event = {
      body: JSON.stringify(invalidUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors).toContain('Name is required');
  });

  test('should return validation error for missing email', async () => {
    const invalidUserData = {
      name: 'John Doe',
      age: 30,
      address: '123 Main St',
      dob: '1993-01-01'
    };

    const event = {
      body: JSON.stringify(invalidUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors).toContain('Email is required');
  });

  test('should return validation error for missing age', async () => {
    const invalidUserData = {
      name: 'John Doe',
      email: 'john@example.com',
      address: '123 Main St',
      dob: '1993-01-01'
    };

    const event = {
      body: JSON.stringify(invalidUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors).toContain('Age is required');
  });

  test('should return validation error for missing address', async () => {
    const invalidUserData = {
      name: 'John Doe',
      email: 'john@example.com',
      age: 30,
      dob: '1993-01-01'
    };

    const event = {
      body: JSON.stringify(invalidUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors).toContain('Address is required');
  });

  test('should return validation error for missing dob', async () => {
    const invalidUserData = {
      name: 'John Doe',
      email: 'john@example.com',
      age: 30,
      address: '123 Main St'
    };

    const event = {
      body: JSON.stringify(invalidUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors).toContain('Date of birth is required');
  });

  test('should return validation error for multiple missing fields', async () => {
    const invalidUserData = {
      name: 'John Doe'
    };

    const event = {
      body: JSON.stringify(invalidUserData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Validation failed');
    expect(body.errors).toContain('Email is required');
    expect(body.errors).toContain('Age is required');
    expect(body.errors).toContain('Address is required');
    expect(body.errors).toContain('Date of birth is required');
  });

  test('should return 409 for duplicate email', async () => {
    const userData = {
      name: 'John Doe',
      email: 'john+81953@example.com',
      age: 30,
      address: '123 Main St',
      dob: '1993-01-01'
    };

    // Try to create second user with same email
    const event = {
      body: JSON.stringify(userData)
    };

    const response = await create(event);
    const body = JSON.parse(response.body);
    console.log('response', response , body)
    expect(response.statusCode).toBe(409);
    expect(body.success).toBe(false);
    expect(body.message).toBe('User with this email already exists');
  });


  test('should handle empty request body', async () => {
    const event = {
      body: ''
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Invalid JSON in request body');
  });

  test('should handle null request body', async () => {
    const event = {
      body: "jj"
    };

    const response = await create(event);
    const body = JSON.parse(response.body);

    expect(response.statusCode).toBe(400);
    expect(body.success).toBe(false);
    expect(body.message).toBe('Invalid JSON in request body');
  });
});