const { connectToDatabase } = require('../lib/database');
const { successResponse, errorResponse, validationErrorResponse } = require('../lib/response');
const { validateUser } = require('../lib/validation');
const User = require('../entities/User');

const create = async (event) => {
  try {
    await connectToDatabase();

    let userData;
    try {
      userData = JSON.parse(event.body);
    } catch (error) {
      return errorResponse('Invalid JSON in request body', 400);
    }

    // Validate user data
    const validationErrors = validateUser(userData);
    if (validationErrors.length > 0) {
      return validationErrorResponse(validationErrors);
    }

    // Check if user with email already exists
    const existingUser = await User.findOne({ email: userData.email });
    if (existingUser) {
      return errorResponse('User with this email already exists', 409);
    }

    // Create new user
    const newUser = new User(userData);
    const savedUser = await newUser.save();

    return successResponse(savedUser, 'User created successfully', 201);
  } catch (error) {
    console.error('Error creating user:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return validationErrorResponse(errors);
    }
    
    return errorResponse('Internal server error', 500, error.message);
  }
};

module.exports = { create };
module.exports.handler = create;