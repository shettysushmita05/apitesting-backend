const validateUser = (userData) => {
  const errors = [];

  // Name validation
  if (!userData.name) {
    errors.push('Name is required');
  }

  // Email validation
  if (!userData.email) {
    errors.push('Email is required');
  }

  // Age validation
  if (!userData.age) {
    errors.push('Age is required');
  }

  // Address validation
  if (!userData.address) {
    errors.push('Address is required');
  }

  // DOB validation
  if (!userData.dob) {
    errors.push('Date of birth is required');
  }

  return errors;
};

const validateUpdateUser = (userData) => {
  const errors = [];

  // For updates, we don't require all fields
  // Just check if provided fields are valid
  if (userData.name && userData.name.trim().length === 0) {
    errors.push('Name cannot be empty');
  }

  if (userData.email && userData.email.trim().length === 0) {
    errors.push('Email cannot be empty');
  }

  if (userData.address && userData.address.trim().length === 0) {
    errors.push('Address cannot be empty');
  }

  return errors;
};

const validateObjectId = (id) => {
  const objectIdRegex = /^[0-9a-fA-F]{24}$/;
  return objectIdRegex.test(id);
};

module.exports = {
  validateUser,
  validateUpdateUser,
  validateObjectId
};