const { connectToDatabase } = require('../lib/database');
const { successResponse, errorResponse } = require('../lib/response');
const User = require('../entities/User');

const getAll = async (event) => {
  try {
    await connectToDatabase();

    // Parse query parameters
    const queryParams = event.queryStringParameters || {};
    const page = parseInt(queryParams.page) || 1;
    const limit = parseInt(queryParams.limit) || 10;
    const skip = (page - 1) * limit;

    // Build filter object
    const filter = {};
    if (queryParams.name) {
      filter.name = { $regex: queryParams.name, $options: 'i' };
    }
    if (queryParams.email) {
      filter.email = { $regex: queryParams.email, $options: 'i' };
    }
    if (queryParams.address) {
      filter.address = { $regex: queryParams.address, $options: 'i' };
    }

    // Get users with pagination
    const users = await User.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean();

    const totalUsers = await User.countDocuments(filter);
    const totalPages = Math.ceil(totalUsers / limit);

    const response = {
      users,
      pagination: {
        currentPage: page,
        totalPages,
        totalUsers,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1
      }
    };

    return successResponse(response, 'Users retrieved successfully');
  } catch (error) {
    console.error('Error retrieving users:', error);
    return errorResponse('Internal server error', 500, error.message);
  }
};

module.exports = { getAll };
module.exports.handler = getAll;