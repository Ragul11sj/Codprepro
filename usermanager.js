import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

class UserManager {
  constructor() {
    const userSchema = new mongoose.Schema({
      username: { type: String, required: true, unique: true },
      email: { type: String, required: true, unique: true },
      passwordHash: { type: String, required: true },
      createdAt: { type: Date, default: Date.now }
    });
    this.User = mongoose.model('User', userSchema);
  }

  async createUser(username, email, password) {
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const user = new this.User({ username, email, passwordHash });
    await user.save();
    return user;
  }

  async findUserByUsername(username) {
    return this.User.findOne({ username });
  }

  async findUserByEmail(email) {
    return this.User.findOne({ email });
  }

  async findUserByUsernameOrEmail(usernameOrEmail) {
    return this.User.findOne({
      $or: [
        { username: usernameOrEmail },
        { email: usernameOrEmail }
      ]
    });
  }

  async validateUser(usernameOrEmail, password) {
    const user = await this.findUserByUsernameOrEmail(usernameOrEmail);
    if (!user) return false;
    return bcrypt.compare(password, user.passwordHash);
  }

  async init(username) {
    let user = await this.findUserByUsername(username);
    if (!user) {
      user = await this.createUser(username, `${username}@example.com`, "password123");
    }
    return user;
  }
}

export default UserManager;
