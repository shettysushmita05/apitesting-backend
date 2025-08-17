const { connectToDatabase } = require('../lib/database');
const { successResponse, errorResponse } = require('../lib/response');
const { validateObjectId } = require('../lib/validation');
const User = require('../entities/User');

const deleteUser = async (event) => {
  try {
    await connectToDatabase();

    const { id } = event.pathParameters;

    // Validate ObjectId format
    if (!validateObjectId(id)) {
      return errorResponse('Invalid user ID format', 400);
    }

    const deletedUser = await User.findByIdAndDelete(id);
    if (!deletedUser) {
      return errorResponse('User not found', 404);
    }

    return successResponse(
      { id: deletedUser._id, name: deletedUser.name }, 
      'User deleted successfully'
    );
  } catch (error) {
    console.error('Error deleting user:', error);
    return errorResponse('Internal server error', 500, error.message);
  }
};

module.exports = { deleteUser };
module.exports.handler = deleteUser;