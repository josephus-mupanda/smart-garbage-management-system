import bcrypt from 'bcrypt';
import { User, Role, UserRole as UserRoleModel } from './models';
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

    console.log('=== DEBUG Token Generation ===');
    console.log('User ID:', user.id);
    console.log('User Role:', role);

    const tokens = await TokenService.generateAuthTokens({
      id: user.id,
      role,
    });

    console.log('Tokens generated:', tokens);
    console.log('Access Token:', tokens.accessToken ? 'Present' : 'Missing');
    console.log('Refresh Token:', tokens.refreshToken ? 'Present' : 'Missing');
    console.log('=== END DEBUG ===');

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
    console.log('=== DEBUG getUserRole START ===');
    console.log('Searching for userId:', userId);

    try {
      const userRole = await UserRoleModel.findOne({
        where: { userId },
        include: [
          {
            model: Role,
            as: 'role',
          },
        ],
      });

      console.log('userRole found:', !!userRole);

      if (!userRole) {
        console.log('No UserRole found for this user');
        throw new Error('User role not assigned');
      }

      // Log everything about the userRole instance
      console.log('userRole instance:', userRole);
      console.log('userRole.toJSON():', userRole.toJSON());
      console.log('userRole.get():', userRole.get());

      // Try different ways to access the role
      console.log('userRole.role:', (userRole as any).role);
      console.log('userRole.Role:', (userRole as any).Role);
      console.log('userRole.get("role"):', userRole.get('role'));
      console.log('userRole.get("Role"):', userRole.get('Role'));

      // Check if role is accessible via the getDataValue method
      console.log('userRole.getDataValue("role"):', (userRole as any).getDataValue?.('role'));

      // Check the raw data structure
      const rawData = (userRole as any).dataValues;
      console.log('raw dataValues:', rawData);
      if (rawData) {
        console.log('Keys in dataValues:', Object.keys(rawData));
        console.log('Has role property:', 'role' in rawData);
        console.log('Has Role property:', 'Role' in rawData);
      }

      console.log('=== DEBUG getUserRole END ===');

      // Try multiple access patterns
      const roleInstance =
        (userRole as any).role ||
        (userRole as any).Role ||
        userRole.get('role') ||
        userRole.get('Role');

      if (!roleInstance) {
        console.error('Role instance not found in any expected location');
        throw new Error('User role not assigned - role instance missing');
      }

      console.log('Role instance found:', roleInstance);
      console.log('Role name:', roleInstance.name);

      return roleInstance.name;
    } catch (error) {
      console.error('Error in getUserRole:', error);
      throw error;
    }
  }
  // private static async getUserRole(userId: string): Promise<UserRole> {
  //   const userRole = await UserRoleModel.findOne({
  //     where: { userId },
  //     include: [
  //       {
  //         model: Role,
  //         as: 'role',
  //       },
  //     ],
  //   });

  //   if (!userRole || !userRole.role) {
  //     throw new Error('User role not assigned');
  //   }

  //   return userRole.role.name;
  // }
}
