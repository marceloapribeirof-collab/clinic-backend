import { Router } from 'express';
import { prisma } from '../prismaClient';
const router = Router();
router.get('/kpis', async (req:any, res) => {
  const { unitId } = req.user;
  const where = unitId ? { unitId } : {};
  const totalPatients = await prisma.patient.count({ where });
  const revenue = await prisma.session.aggregate({ _sum: { price: true }, where });
  // treatments distribution
  const treatments = await prisma.session.groupBy({ by: ['treatment'], _count: { treatment: true }, where });
  res.json({ totalPatients, revenue: revenue._sum.price || 0, treatments });
});
export default router;
