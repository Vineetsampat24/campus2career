import jwt from 'jsonwebtoken';
import { dbStore } from '../data/store.js';

const getJwtSecret = () =>
  process.env.JWT_SECRET || 'promptforge_ats_super_secret_key_change_in_production_2026';

export function signToken(userId) {
  return jwt.sign({ id: String(userId) }, getJwtSecret(), {
    expiresIn: '7d',
  });
}

export async function protect(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please sign in.',
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, getJwtSecret());
    const user = await dbStore.findUserById(decoded.id);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User account no longer exists.',
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Session expired or invalid token. Please sign in again.',
    });
  }
}
