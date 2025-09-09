import { DataTypes, Model } from 'sequelize';
import bcrypt from 'bcryptjs';
import { sequelize } from '../config/database';
import { roles } from '../config/roles';

const User = sequelize.define('User', {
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
    beforeSave: async (user: any) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 8);
      }
    },
  },
});

// Instance method to check if password matches
User.prototype.isPasswordMatch = async function (password: string) {
  return bcrypt.compare(password, (this as any).password);
};

// Static method to check if email is taken
(User as any).isEmailTaken = async function (email: string, excludeUserId: number | null = null) {
  const whereClause: any = { email };
  if (excludeUserId) {
    whereClause.id = { [require('sequelize').Op.ne]: excludeUserId };
  }
  const user = await this.findOne({ where: whereClause });
  return !!user;
};

// Override toJSON to exclude password
User.prototype.toJSON = function () {
  const values = { ...(this as any).get() };
  delete values.password;
  return values;
};

export default User;
