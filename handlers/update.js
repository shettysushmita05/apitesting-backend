const { connectToDatabase } = require('../lib/database');
const { successResponse, errorResponse, validationErrorResponse } = require('../lib/response');
const { validateUpdateUser, validateObjectId } = require('../lib/validation');
const User = require('../entities/User');

const update = async (event) => {
  try {
    await connectToDatabase();

    const { id } = event.pathParameters;

    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return errorResponse('Invalid user ID format', 400);
    }

    let updateData;
    try {
      updateData = JSON.parse(event.body);
    } catch (error) {
      return errorResponse('Invalid JSON in request body', 400);
    }

    // Validate update data
    const validationErrors = validateUpdateUser(updateData);
    if (validationErrors.length > 0) {
      return validationErrorResponse(validationErrors);
    }

    // Check if email is being updated and if it already exists
    if (updateData.email) {
      const existingUser = await User.findOne({ 
        email: updateData.email,
        _id: { $ne: id }
      });
      if (existingUser) {
        return errorResponse('User with this email already exists', 409);
      }
    }

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      id,
      updateData,
      { 
        new: true, 
        runValidators: true,
        context: 'query'
      }
    );

    if (!updatedUser) {
      return errorResponse('User not found', 404);
    }

    return successResponse(updatedUser, 'User updated successfully');
  } catch (error) {
    console.error('Error updating user:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return validationErrorResponse(errors);
    }
    
    return errorResponse('Internal server error', 500, error.message);
  }
};

module.exports = { update };
module.exports.handler = update;