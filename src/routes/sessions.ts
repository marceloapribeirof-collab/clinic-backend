import { Router } from 'express';
import { prisma } from '../prismaClient';
const router = Router();
router.get('/', async (req:any, res) => {
  const { unitId } = req.user;
  const where = req.query.unitId ? { unitId: String(req.query.unitId) } : (unitId ? { unitId } : {});
  const sessions = await prisma.session.findMany({ where, orderBy: { date: 'desc' } });
  res.json(sessions);
});
router.post('/', async (req:any, res) => {
  const data = req.body;
  if(req.user.unitId) data.unitId = req.user.unitId;
  const session = await prisma.session.create({ data });
  res.json(session);
});
export default router;
