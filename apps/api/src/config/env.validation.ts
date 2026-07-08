import * as Joi from 'joi';

export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .required(),

  PORT: Joi.number().default(3002),

  DATABASE_HOST: Joi.string().required(),

  DATABASE_PORT: Joi.number().required(),

  DATABASE_USER: Joi.string().required(),

  DATABASE_PASSWORD: Joi.string().required(),

  DATABASE_NAME: Joi.string().required(),

  REDIS_HOST: Joi.string().required(),

  REDIS_PORT: Joi.number().required(),

  JWT_SECRET: Joi.string().min(10).required(),

  JWT_REFRESH_SECRET: Joi.string().min(10).required(),

  JWT_EXPIRES_IN: Joi.string().default('1h'),

  JWT_REFRESH_EXPIRES_IN: Joi.string().default('7d'),
});