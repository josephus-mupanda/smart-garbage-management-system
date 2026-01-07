import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import swaggerUi from 'swagger-ui-express';
import rateLimit from 'express-rate-limit';
import { errorHandler, AppError } from './middlewares';
import { swaggerDocument } from './config';
import { EmailService } from './modules/auth/email/email.service';

import routes from './routes';
import passport from './modules/auth/oauth';

// Initialize email service
EmailService.initialize();

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
);

app.use(passport.initialize());

app.use('/api/v1', routes);

app.get('/error-test', (_req, _res, next) => {
  next(new AppError('This is a test error'));
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(errorHandler);

export default app;
