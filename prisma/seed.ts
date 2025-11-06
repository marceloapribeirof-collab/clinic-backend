import { prisma } from '../src/prismaClient';
import bcrypt from 'bcrypt';
async function main(){
  const pass = await bcrypt.hash('Senha123', 10);
  const u1 = await prisma.unit.create({ data: { name: 'Unidade Centro' } });
  const u2 = await prisma.unit.create({ data: { name: 'Unidade Norte' } });
  const u3 = await prisma.unit.create({ data: { name: 'Unidade Sul' } });
  const u4 = await prisma.unit.create({ data: { name: 'Unidade Leste' } });
  const admin = await prisma.user.create({ data: { name: 'Admin', email: 'admin@clinica.com', password: pass, role: 'ADMIN' } });
  const manager = await prisma.user.create({ data: { name: 'Gestor Centro', email: 'gestor@clinica.com', password: pass, role: 'MANAGER', unitId: u1.id } });
  // alguns pacientes
  await prisma.patient.create({ data: { name: 'Ana Silva', birth: new Date('1990-05-12'), phone: '11999990001', unitId: u1.id, skinType: 'Normal', notes: 'Cliente VIP' } });
  await prisma.patient.create({ data: { name: 'Carlos Souza', birth: new Date('1985-11-02'), phone: '11999990002', unitId: u2.id, skinType: 'Oleosa' } });
  console.log('Seed completed');
}
main().catch(e=>{console.error(e); process.exit(1)}).finally(()=>prisma.$disconnect());
