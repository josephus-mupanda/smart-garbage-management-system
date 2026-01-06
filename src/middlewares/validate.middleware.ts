import { Request, Response, NextFunction } from 'express';
import { Schema } from 'joi';

export const validateBody = (schema: Schema) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const { error } = schema.validate(req.body);

    // if (error) {
    //   const errors = error.details.map((detail) => ({
    //     field: detail.path.join('.'),
    //     message: detail.message,
    //   }));
    //   return res.status(400).json({ errors });
    // }
    if (error) return res.status(400).json({ message: error.details[0].message });
    next();
  };
};
