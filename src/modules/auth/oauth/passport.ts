import passport from 'passport';
import { env } from '../../../config';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as FacebookStrategy } from 'passport-facebook';
import { User, Role, UserRole as UserRoleModel } from '../models';
import { UserRole } from '../auth.types';

const baseUrl = env.node === 'production' ? 'https://yourdomain.com' : 'http://localhost:5000';

passport.use(
  new GoogleStrategy(
    {
      clientID: env.oauth.google.clientId!,
      clientSecret: env.oauth.google.clientSecret!,
      callbackURL: `${baseUrl}/api/v1/auth/oauth/google/callback`,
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

        done(null, { id: user.id, role: roleName });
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
      callbackURL: `${baseUrl}/api/v1/auth/oauth/facebook/callback`,
      profileFields: ['id', 'emails', 'name', 'displayName', 'photos'],
      scope: ['email', 'public_profile'],
      enableProof: true,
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

        done(null, { id: user.id, role: roleName });
      } catch (err) {
        done(err as any);
      }
    },
  ),
);

export default passport;
