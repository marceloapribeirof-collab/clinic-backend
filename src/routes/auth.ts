import { Router } from 'express';
import { prisma } from '../prismaClient';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
const router = Router();
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where:{ email } });
  if(!user) return res.status(401).json({ message: 'Credenciais inválidas' });
  const match = await bcrypt.compare(password, user.password);
  if(!match) return res.status(401).json({ message: 'Credenciais inválidas' });
  const token = jwt.sign({ userId: user.id, role: user.role, unitId: user.unitId }, process.env.JWT_SECRET! , { expiresIn: '8h' });
  res.json({ token, user: { id: user.id, name: user.name, role: user.role, unitId: user.unitId } });
});
export default router;
