import { DataTypes, Model } from 'sequelize';
import bcrypt from 'bcryptjs';
import { sequelize } from '../config/database';
import { roles } from '../config/roles';

interface UserAttributes {
  id?: number;
  name: string;
  email: string;
  password: string;
  role?: string;
  isEmailVerified?: boolean;
}

class User extends Model<UserAttributes> implements UserAttributes {
  public id!: number;
  public name!: string;
  public email!: string;
  public password!: string;
  public role!: string;
  public isEmailVerified!: boolean;

  public async isPasswordMatch(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  public static async isEmailTaken(email: string, excludeUserId: number | null = null): Promise<boolean> {
    const whereClause: any = { email };
    if (excludeUserId) {
      whereClause.id = { [require('sequelize').Op.ne]: excludeUserId };
    }
    const user = await this.findOne({ where: whereClause });
    return !!user;
  }

  public toJSON() {
    const values = { ...this.get() };
    delete (values as any).password;
    return values;
  }
}

User.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: true,
    },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true,
      notEmpty: true,
    },
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      len: [8, 255],
      is: {
        args: /^(?=.*[a-zA-Z])(?=.*\d)/,
        msg: 'Password must contain at least one letter and one number',
      },
    },
  },
  role: {
    type: DataTypes.ENUM(...roles),
    defaultValue: 'user',
  },
  isEmailVerified: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  sequelize,
  modelName: 'User',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['email'],
    },
    {
      fields: ['role'],
    },
  ],
  hooks: {
    beforeSave: async (user: User) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 8);
      }
    },
  },
});

export default User;
