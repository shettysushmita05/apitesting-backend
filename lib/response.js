const createResponse = (statusCode, body, headers = {}) => {
  return {
    statusCode,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Credentials': true,
      ...headers
    },
    body: JSON.stringify(body)
  };
};

const successResponse = (data, message = 'Success', statusCode = 200) => {
  return createResponse(statusCode, {
    success: true,
    message,
    data
  });
};

const errorResponse = (message, statusCode = 500, error = null) => {
  const body = {
    success: false,
    message,
  };

  if (error && process.env.NODE_ENV !== 'production') {
    body.error = error;
  }

  return createResponse(statusCode, body);
};

const validationErrorResponse = (errors) => {
  return createResponse(400, {
    success: false,
    message: 'Validation failed',
    errors
  });
};

module.exports = {
  createResponse,
  successResponse,
  errorResponse,
  validationErrorResponse
};