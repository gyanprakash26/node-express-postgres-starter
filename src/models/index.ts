import User from './user.model';
import Token from './token.model';

// Define associations
User.hasMany(Token, { 
  foreignKey: 'userId', 
  as: 'tokens',
  onDelete: 'CASCADE'
});
Token.belongsTo(User, { 
  foreignKey: 'userId', 
  as: 'user'
});

export { User, Token };
