const { connectToDatabase } = require('../lib/database');
const { successResponse, errorResponse } = require('../lib/response');
const { validateObjectId } = require('../lib/validation');
const User = require('../entities/User');

const getById = async (event) => {
  try {
    await connectToDatabase();

    const { id } = event.pathParameters;

    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return errorResponse('Invalid user ID format', 400);
    }

    const user = await User.findById(id);
    if (!user) {
      return errorResponse('User not found', 404);
    }

    return successResponse(user, 'User retrieved successfully');
  } catch (error) {
    console.error('Error retrieving user:', error);
    return errorResponse('Internal server error', 500, error.message);
  }
};

module.exports = { getById };
module.exports.handler = getById;