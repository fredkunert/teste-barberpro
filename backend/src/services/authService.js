const bcrypt = require('bcrypt');
const AppError = require('../utils/AppError');
const { generateToken } = require('../utils/jwt');
const userRepository = require('../repositories/userRepository');

class AuthService {
  async register(data) {
    const { name, email, password, role, phone } = data;

    if (!name || !email || !password || !role || !phone) {
      throw new AppError('Todos os campos são obrigatórios.', 400);
    }

    if (!['admin', 'client'].includes(role)) {
      throw new AppError('Perfil inválido.', 400);
    }

    if (password.length < 6) {
      throw new AppError('A senha deve ter no mínimo 6 caracteres.', 400);
    }

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
      throw new AppError('E-mail já cadastrado.', 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    return userRepository.create({
      name,
      email,
      password: hashedPassword,
      role,
      phone
    });
  }

  async login(data) {
    const { email, password } = data;

    if (!email || !password) {
      throw new AppError('E-mail e senha são obrigatórios.', 400);
    }

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new AppError('Credenciais inválidas.', 401);
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new AppError('Credenciais inválidas.', 401);
    }

    const token = generateToken(user);

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone
      }
    };
  }

  async me(userId) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError('Usuário não encontrado.', 404);
    }
    return user;
  }
}

module.exports = new AuthService();