module.exports = {
  META_CODE: {
    SUCCESS: 1,
    FAIL: 0,
  },
  RESPONSE_CODE: {
    SUCCESS: 200,
    SUCCESS_NEW_RESOURCE: 201,
    SUCCESS_WITHOUT_RESPONSE: 204,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    NOT_FOUND: 404,
    FORBIDDEN: 403,
    UPGRADE_REQUIRED: 426,
    INTERNAL_SERVER: 500,
    MAINTENANCE: 503,
    TOKEN_INVALID: 498,
    CONFLICT: 409,
  },
  ROLE_ACCESS: {
    ALL: ['customer', 'vendor'],
    CUSTOMER: ['customer'],
    VENDOR: ['vendor'],
  },
  HTTP_METHOD: {
    GET: 'GET',
    POST: 'POST',
    PUT: 'PUT',
    DELETE: 'DELETE',
  },
  CHECK_TYPE: {
    PRODUCT_ROLE: 'product_role',
  },
  PARAM_SOURCE: {
    BODY: 'body',
    QUERY: 'query',
    PARAMS: 'params',
  },
  PAGE: 1,
  LIMIT: 10,
  ORDER_STATUS: {
    PENDING: 'PENDING',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED',
  },
};
