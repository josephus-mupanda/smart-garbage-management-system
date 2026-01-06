import passport from 'passport';
import { env } from '../../../config';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import { User, Role, UserRole as UserRoleModel } from '../../../models';
import { TokenService } from '../tokens/token.service';
import { UserRole } from '../auth.types';

passport.use(
  new GoogleStrategy(
    {
      clientID: env.oauth.google.clientId!,
      clientSecret: env.oauth.google.clientSecret!,
      callbackURL: '/auth/google/callback',
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0].value;
        if (!email) return done(new Error('No email found'));

        let user = await User.findOne({ where: { email } });
        if (!user) {
          user = await User.create({ email, password: '', isEmailVerified: true });
          const role = await Role.findOne({ where: { name: 'AGENT' } });
          if (role) await UserRoleModel.create({ userId: user.id, roleId: role.id });
        }

        const userRole = await UserRoleModel.findOne({
          where: { userId: user.id },
          include: [Role],
        });
        const roleName = (userRole?.role.name as UserRole) || 'AGENT';

        const tokens = TokenService.generateAuthTokens({ id: user.id, role: roleName });
        done(null, { user: { id: user.id, role: roleName as any }, tokens });
      } catch (err) {
        done(err as any);
      }
    },
  ),
);

passport.use(
  new FacebookStrategy(
    {
      clientID: env.oauth.facebook.appId!,
      clientSecret: env.oauth.facebook.appSecret!,
      callbackURL: '/auth/facebook/callback',
      profileFields: ['id', 'emails', 'name'],
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0].value;
        if (!email) return done(new Error('No email found'));

        let user = await User.findOne({ where: { email } });
        if (!user) {
          user = await User.create({ email, password: '', isEmailVerified: true });
          const role = await Role.findOne({ where: { name: 'AGENT' } });
          if (role) await UserRoleModel.create({ userId: user.id, roleId: role.id });
        }

        const userRole = await UserRoleModel.findOne({
          where: { userId: user.id },
          include: [Role],
        });
        const roleName = (userRole?.role.name as UserRole) || 'AGENT';

        const tokens = TokenService.generateAuthTokens({ id: user.id, role: roleName });
        done(null, { user: { id: user.id, role: roleName as any }, tokens });
      } catch (err) {
        done(err as any);
      }
    },
  ),
);

export default passport;
