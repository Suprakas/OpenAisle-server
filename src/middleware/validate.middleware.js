import { AppError } from '../utils/AppError.js';

// Validates req.body / req.query / req.params with Zod schemas.
// Parsed (cleaned, type-converted) values go to req.valid,
// because in Express 5 req.query is read-only.
export const validate = (schemas) => (req, res, next) => {
  req.valid = {};

  for (const part of ['params', 'query', 'body']) {
    if (!schemas[part]) continue;

    const result = schemas[part].safeParse(req[part] ?? {});
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      throw new AppError(400, 'Please check the highlighted fields', details);
    }
    req.valid[part] = result.data;
  }

  next();
};
