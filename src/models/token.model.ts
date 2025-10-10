import { DataTypes, Model } from 'sequelize';
import { sequelize } from '../config/database';
import { tokenTypes } from '../config/tokens';

interface TokenAttributes {
  id?: number;
  token: string;
  userId: number;
  type: string;
  expires: Date;
  blacklisted?: boolean;
}

class Token extends Model<TokenAttributes> implements TokenAttributes {
  public id!: number;
  public token!: string;
  public userId!: number;
  public type!: string;
  public expires!: Date;
  public blacklisted!: boolean;
}

Token.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  token: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'Users',
      key: 'id',
    },
  },
  type: {
    type: DataTypes.ENUM(tokenTypes.REFRESH, tokenTypes.RESET_PASSWORD, tokenTypes.VERIFY_EMAIL),
    allowNull: false,
  },
  expires: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  blacklisted: {
    type: DataTypes.BOOLEAN,
    defaultValue: false,
  },
}, {
  sequelize,
  modelName: 'Token',
  timestamps: true,
  indexes: [
    {
      unique: true,
      fields: ['token'],
    },
    {
      fields: ['userId', 'type'],
    },
    {
      fields: ['expires'],
    },
  ],
});

export default Token;
