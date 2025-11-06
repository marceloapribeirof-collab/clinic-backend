import { Router } from 'express';
import { prisma } from '../prismaClient';
const router = Router();
router.get('/', async (req: any, res) => {
  const { unitId } = req.user;
  const where = req.query.unitId ? { unitId: String(req.query.unitId) } : (unitId ? { unitId } : {});
  const patients = await prisma.patient.findMany({ where, orderBy: { createdAt: 'desc' } });
  res.json(patients);
});
router.post('/', async (req: any, res) => {
  const data = req.body;
  if(req.user.unitId) data.unitId = req.user.unitId;
  const patient = await prisma.patient.create({ data });
  res.json(patient);
});
router.get('/:id', async (req, res) => {
  const patient = await prisma.patient.findUnique({ where: { id: req.params.id }, include: { sessions: true, images: true } });
  res.json(patient);
});
router.put('/:id', async (req, res) => {
  const patient = await prisma.patient.update({ where: { id: req.params.id }, data: req.body });
  res.json(patient);
});
router.delete('/:id', async (req, res) => {
  await prisma.patient.delete({ where: { id: req.params.id } });
  res.json({ ok: true });
});
export default router;
