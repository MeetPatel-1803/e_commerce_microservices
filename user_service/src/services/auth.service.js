const { generateToken } = require('../utils/jwt');
const { User } = require('../models/index.js');
const ApiError = require('../utils/apiError.js');
const { RESPONSE_CODE, SALT_ROUNDS } = require('../utils/constants.js');
const {
  EMAIL_ALREADY_EXISTS,
  INVALID_CREDENTIALS,
  USER_NOT_FOUND,
} = require('../utils/messages.js');
const bcrypt = require('bcrypt');

const register = async (payload) => {
  const existingUser = await User.findOne({
    where: {
      email: payload.email,
    },
  });

  if (existingUser) {
    throw ApiError(RESPONSE_CODE.CONFLICT, EMAIL_ALREADY_EXISTS);
  }

  const hashedPassword = await bcrypt.hash(payload.password, SALT_ROUNDS);

  const user = await User.create({
    first_name: payload.firstName,
    last_name: payload.lastName,
    email: payload.email,
    password: hashedPassword,
    role: payload.role,
  });

  return {
    id: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    role: user.role,
  };
};

const login = async (payload) => {
  const user = await User.findOne({
    where: {
      email: payload.email,
    },
    raw: true,
  });

  if (!user) {
    throw new ApiError(RESPONSE_CODE.UNAUTHORIZED, USER_NOT_FOUND);
  }

  const isMatch = await bcrypt.compare(payload.password, user.password);

  if (!isMatch) {
    throw ApiError(RESPONSE_CODE.UNAUTHORIZED, INVALID_CREDENTIALS);
  }

  const accessToken = generateToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    accessToken,
    user: {
      id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
    },
  };
};

const getProfile = async (userId) => {
  const user = await User.findByPk(userId, {
    attributes: [
      'id',
      'first_name',
      'last_name',
      'email',
      'role',
      'created_at',
    ],
  });

  if (!user) {
    throw ApiError(RESPONSE_CODE.NOT_FOUND, USER_NOT_FOUND);
  }

  return {
    id: user.id,
    firstName: user.first_name,
    lastName: user.last_name,
    email: user.email,
    role: user.role,
    createdAt: user.created_at,
  };
};

module.exports = {
  register,
  login,
  getProfile,
};
