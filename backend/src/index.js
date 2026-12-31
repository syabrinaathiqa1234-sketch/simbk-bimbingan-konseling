import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { sequelize, models, User, Role, Student, Teacher, CounselingCase, CounselingAppointment, CounselingSession, CounselingFollowup, Classroom, AcademicYear } from './db.js';

const typeDefs = `#graphql
 type User { id: ID!, name: String!, email: String!, role: String! }
 type AuthPayload { token: String!, user: User! }
 type Record { id: ID!, name: String, email: String, student_no: String, title: String, description: String, scheduled_at: String, summary: String, role: String }
 type Stats { students: Int!, teachers: Int!, cases: Int!, appointments: Int!, sessions: Int! }
 type Query { me: User, dashboard: Stats!, records(type: String!): [Record!]!, report: [Record!]! }
 type Mutation { login(email: String!, password: String!): AuthPayload!, saveRecord(type: String!, id: ID, input: String!): Record!, softDelete(type: String!, id: ID!): Boolean! }
`;
const jwtSecret = process.env.JWT_SECRET || 'local-development-secret-change-me';
const resolver = {
 Query: {
  me: (_, __, { user }) => user,
  dashboard: async () => ({ students: await Student.count(), teachers: await Teacher.count(), cases: await CounselingCase.count(), appointments: await CounselingAppointment.count(), sessions: await CounselingSession.count() }),
  records: async (_, { type }) => { const m = models[type]; if (!m) throw new Error('Unsupported record type'); return m.findAll({ limit: 100, order: [['id','DESC']] }); },
  report: async () => CounselingCase.findAll({ limit: 200, order: [['id','DESC']] })
 },
 Mutation: {
  login: async (_, { email, password }) => { if (!/^\S+@\S+\.\S+$/.test(email) || !password) throw new Error('Email/password tidak valid'); const user = await User.findOne({ where: { email }, include: [{ model: Role }] }); if (!user || !await bcrypt.compare(password, user.password_hash)) throw new Error('Email atau password salah'); const role = user.role?.name || 'siswa'; const token = jwt.sign({ id: user.id, role }, jwtSecret, { expiresIn: '8h' }); return { token, user: { id: user.id, name: user.name, email: user.email, role } }; },
  saveRecord: async (_, { type, id, input }, { user }) => { if (!user) throw new Error('Autentikasi diperlukan'); let data; try { data = JSON.parse(input); } catch { throw new Error('Input harus berupa JSON valid'); } const allowed = { students: ['name','student_no','user_id','gender_id','classroom_id'], teachers: ['user_id','employee_no'], counseling_cases: ['student_id','teacher_id','category_id','status_id','priority_id','title','description'], counseling_appointments: ['case_id','student_id','teacher_id','status_id','scheduled_at','note'], counseling_sessions: ['appointment_id','media_id','summary','private_note'], classrooms: ['name'], academic_years: ['name'], counseling_followups: ['case_id','status_id','due_at','note'] }; const M = models[type]; if (!M || !allowed[type]) throw new Error('Jenis data tidak didukung'); const clean = Object.fromEntries(Object.entries(data).filter(([k]) => allowed[type].includes(k))); if (type === 'counseling_cases' && (!clean.title?.trim() || !clean.description?.trim())) throw new Error('Judul dan deskripsi wajib diisi'); const row = id ? await M.findByPk(id) : null; if (id && !row) throw new Error('Data tidak ditemukan'); return row ? (await row.update(clean)) : M.create(clean); },
  softDelete: async (_, { type, id }, { user }) => { if (!user) throw new Error('Autentikasi diperlukan'); const m = models[type]; if (!m) throw new Error('Jenis data tidak didukung'); const row = await m.findByPk(id); if (!row) return false; await row.destroy(); return true; }
 }
};
async function main(){
 await sequelize.authenticate();
 const app = express(); app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
 const server = new ApolloServer({ typeDefs, resolvers: resolver }); await server.start();
 app.use('/graphql', express.json(), expressMiddleware(server, { context: async ({ req }) => { const token = (req.headers.authorization || '').replace(/^Bearer\s+/i,''); let user = null; if (token) { try { const p = jwt.verify(token, jwtSecret); user = await User.findByPk(p.id, { include: [Role] }); if (user) user = { id:user.id, name:user.name, email:user.email, role:user.role?.name }; } catch {} } return { user }; } }));
 app.get('/health', (_,res)=>res.json({ok:true})); const port = Number(process.env.PORT || 4000); app.listen(port,()=>console.log(`SIMBK GraphQL ready at http://localhost:${port}/graphql`));
}
main().catch(e=>{ console.error('Startup failed:',e.message); process.exit(1); });
