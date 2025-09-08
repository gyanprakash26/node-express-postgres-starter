const User = require('./user.model');
const Token = require('./token.model');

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

module.exports = {
  User,
  Token,
};
