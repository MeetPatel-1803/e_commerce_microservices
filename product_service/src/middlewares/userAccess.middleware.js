const ApiError = require('../utils/apiError');
const {
  RESPONSE_CODE,
  ROLE_ACCESS,
  HTTP_METHOD,
} = require('../utils/constants');
const { UNAUTHORIZED_ACCESS } = require('../utils/messages');

/**
 * Middleware to check user role access.
 * Can be used as a factory: `userAccess(['vendor'])` or `userAccess(ROLE_ACCESS.VENDOR)`
 * Or directly: `userAccess` (in which case it infers required roles from request method/path, e.g. POST /product requires vendor)
 */
const userAccess = (allowedRolesOrReq, res, next) => {
  const checkRoles = (req, roles, nextFn) => {
    if (!req.user || !req.user.role) {
      return nextFn(
        new ApiError(RESPONSE_CODE.UNAUTHORIZED, UNAUTHORIZED_ACCESS)
      );
    }

    if (!roles.includes(req.user.role)) {
      return nextFn(
        new ApiError(RESPONSE_CODE.UNAUTHORIZED, UNAUTHORIZED_ACCESS)
      );
    }

    nextFn();
  };

  // If used as a factory function: userAccess(['vendor'])
  if (
    Array.isArray(allowedRolesOrReq) ||
    typeof allowedRolesOrReq === 'string'
  ) {
    const roles = Array.isArray(allowedRolesOrReq)
      ? allowedRolesOrReq
      : [allowedRolesOrReq];
    return (req, res, next) => checkRoles(req, roles, next);
  }

  // If used directly as a middleware: router.post("/product", authUser, userAccess)
  const req = allowedRolesOrReq;
  let allowedRoles = ROLE_ACCESS.ALL;

  const matchedPath = req.route ? req.route.path : req.path;

  // For POST /product or POST / (relative path), restrict to VENDOR
  if (
    req.method === HTTP_METHOD.POST &&
    (matchedPath === '/product' ||
      matchedPath === '/' ||
      matchedPath === '/product/')
  ) {
    allowedRoles = ROLE_ACCESS.VENDOR;
  }
  if (
    req.method === HTTP_METHOD.GET &&
    (matchedPath === '/product' ||
      matchedPath === '/' ||
      matchedPath === '/product/')
  ) {
    allowedRoles = ROLE_ACCESS.ALL;
  }
  if (
    req.method === HTTP_METHOD.GET &&
    (matchedPath === '/product/:id' || /^\/product\/[^\/]+$/.test(matchedPath))
  ) {
    allowedRoles = ROLE_ACCESS.ALL;
  }
  if (
    req.method === HTTP_METHOD.DELETE &&
    (matchedPath === '/product/:id' || /^\/product\/[^\/]+$/.test(matchedPath))
  ) {
    allowedRoles = ROLE_ACCESS.VENDOR;
  }
  if (
    req.method === HTTP_METHOD.PUT &&
    (matchedPath === '/product/:id' || /^\/product\/[^\/]+$/.test(matchedPath))
  ) {
    allowedRoles = ROLE_ACCESS.VENDOR;
  }

  return checkRoles(req, allowedRoles, next);
};

module.exports = userAccess;
