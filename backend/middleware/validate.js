function validateBody(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (result.success) {
      req.body = result.data;
      return next();
    }
    const err = new Error('Invalid request body');
    err.status = 400;
    err.expose = true;
    err.details = result.error.flatten();
    return next(err);
  };
}

module.exports = { validateBody };
