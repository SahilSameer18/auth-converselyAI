const Joi = require('joi');

const taskCreateSchema = Joi.object({
  title: Joi.string().trim().required().messages({
    'string.empty': 'Title is required',
  }),
  description: Joi.string().allow('').trim(),
  dueDate: Joi.date().iso().required().messages({
    'date.format': 'Due date must be a valid ISO 8601 date',
    'any.required': 'Due date is required',
  }),
  status: Joi.string().valid('pending', 'completed').default('pending'),
});

const taskUpdateSchema = Joi.object({
  title: Joi.string().trim(),
  description: Joi.string().allow('').trim(),
  dueDate: Joi.date().iso().messages({
    'date.format': 'Due date must be a valid ISO 8601 date',
  }),
  status: Joi.string().valid('pending', 'completed'),
}).min(1);

const validateTaskCreate = (req, res, next) => {
  const { error } = taskCreateSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return next(error);
  }
  next();
};

const validateTaskUpdate = (req, res, next) => {
  const { error } = taskUpdateSchema.validate(req.body, { abortEarly: false });
  if (error) {
    return next(error);
  }
  next();
};

module.exports = {
  validateTaskCreate,
  validateTaskUpdate,
};
