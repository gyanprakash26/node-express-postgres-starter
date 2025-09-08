const { DataTypes } = require('sequelize');
const bcrypt = require('bcryptjs');
const validator = require('validator');
const { sequelize } = require('../config/database');
const { roles } = require('../config/roles');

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
    type: DataTypes.ENUM(roles),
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
    beforeSave: async (user) => {
      if (user.changed('password')) {
        user.password = await bcrypt.hash(user.password, 8);
      }
    },
  },
});

// Instance method to check if password matches
User.prototype.isPasswordMatch = async function (password) {
  return bcrypt.compare(password, this.password);
};

// Static method to check if email is taken
User.isEmailTaken = async function (email, excludeUserId = null) {
  const whereClause = { email };
  if (excludeUserId) {
    whereClause.id = { [sequelize.Sequelize.Op.ne]: excludeUserId };
  }
  const user = await this.findOne({ where: whereClause });
  return !!user;
};

// Override toJSON to exclude password
User.prototype.toJSON = function () {
  const values = { ...this.get() };
  delete values.password;
  return values;
};

module.exports = User;
