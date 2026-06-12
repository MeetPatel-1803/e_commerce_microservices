const asyncHandler = require('../utils/asyncHandler');
const authService = require('../services/auth.service');
const { successResponseData } = require('../utils/response');
const { META_CODE } = require('../utils/constants');
const {
  LOGIN_SUCCESS,
  REGISTER_SUCCESS,
  USER_FETCHED_SUCCESSFULLY,
} = require('../utils/messages');

const login = asyncHandler(async (req, res) => {
  const { accessToken, user } = await authService.login(req.body);
  return successResponseData(res, user, META_CODE.SUCCESS, LOGIN_SUCCESS, {
    token: accessToken,
  });
});

const register = asyncHandler(async (req, res) => {
  const { firstName, lastName, email, password, role } = req.body;
  const result = await authService.register({
    firstName,
    lastName,
    email,
    password,
    role,
  });
  return successResponseData(res, result, META_CODE.SUCCESS, REGISTER_SUCCESS);
});

const getProfile = asyncHandler(async (req, res) => {
  const profile = await authService.getProfile(req.user.userId);
  return successResponseData(
    res,
    profile,
    META_CODE.SUCCESS,
    USER_FETCHED_SUCCESSFULLY
  );
});

module.exports = {
  register,
  login,
  getProfile,
};
