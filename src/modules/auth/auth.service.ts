import bcrypt from 'bcrypt';
import { User, Role, UserRole as UserRoleModel } from '../../models';
import { TokenService } from './tokens/token.service';
import { RegisterDTO, LoginDTO, ResetPasswordDTO, UserRole } from './auth.types';

export class AuthService {
  static async register(data: RegisterDTO) {
    const hashedPassword = await bcrypt.hash(data.password, 12);

    const user = await User.create({
      email: data.email,
      password: hashedPassword,
    });

    await this.assignRole(user.id, data.role);

    await TokenService.createEmailVerificationToken(user.id);

    return { message: 'User registered. Verify your email.' };
  }

  static async login({ email, password }: LoginDTO) {
    const user = await User.findOne({ where: { email } });
    if (!user) {
      throw new Error('Invalid credentials');
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      throw new Error('Invalid credentials');
    }

    const role = await this.getUserRole(user.id);

    const tokens = TokenService.generateAuthTokens({
      id: user.id,
      role,
    });

    return {
      id: user.id,
      email: user.email,
      role,
      ...tokens,
    };
  }

  static async refreshToken(token: string) {
    return TokenService.rotateRefreshToken(token);
  }

  static async logout(userId: string, refreshToken: string) {
    await TokenService.revokeRefreshToken(userId, refreshToken);
  }

  static async verifyEmail(token: string) {
    await TokenService.verifyEmailToken(token);
  }

  static async forgotPassword(email: string) {
    const user = await User.findOne({ where: { email } });
    if (!user) return;

    await TokenService.createPasswordResetToken(user.id);
  }

  static async resetPassword(data: ResetPasswordDTO) {
    await TokenService.resetPassword(data.token, data.newPassword);
  }

  // =========================
  // PRIVATE HELPERS
  // =========================

  private static async assignRole(userId: string, roleName: UserRole) {
    const role = await Role.findOne({ where: { name: roleName } });
    if (!role) {
      throw new Error(`Role ${roleName} not found`);
    }

    await UserRoleModel.create({
      userId,
      roleId: role.id,
    });
  }

  private static async getUserRole(userId: string): Promise<UserRole> {
    const userRole = await UserRoleModel.findOne({
      where: { userId },
      include: [Role],
    });

    if (!userRole || !userRole.role) {
      throw new Error('User role not assigned');
    }

    return userRole.role.name;
  }
}
