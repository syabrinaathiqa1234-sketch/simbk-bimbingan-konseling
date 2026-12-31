import 'dotenv/config';
import { Sequelize, DataTypes } from 'sequelize';

export const sequelize = new Sequelize(process.env.DB_NAME || 'simbk', process.env.DB_USER || 'root', process.env.DB_PASSWORD || '', {
  host: process.env.DB_HOST || '127.0.0.1', port: Number(process.env.DB_PORT || 3306), dialect: 'mysql', logging: false,
  define: { underscored: true, timestamps: true, createdAt: 'create_at', updatedAt: 'update_at', deletedAt: 'delete_at', paranoid: true, charset: 'utf8mb4', collate: 'utf8mb4_unicode_ci', engine: 'InnoDB' }
});

const base = { id: { type: DataTypes.BIGINT.UNSIGNED, primaryKey: true, autoIncrement: true }, create_at: DataTypes.DATE, update_at: DataTypes.DATE, delete_at: DataTypes.DATE };
const model = (name, fields) => sequelize.define(name, { ...base, ...fields }, { tableName: name, paranoid: true });
export const Role = model('roles', { name: { type: DataTypes.STRING(40), unique: true, allowNull: false } });
export const Gender = model('genders', { name: { type: DataTypes.STRING(30), allowNull: false } });
export const CaseStatus = model('case_statuses', { name: { type: DataTypes.STRING(40), allowNull: false } });
export const CasePriority = model('case_priorities', { name: { type: DataTypes.STRING(30), allowNull: false } });
export const CounselingCategory = model('counseling_categories', { name: { type: DataTypes.STRING(80), allowNull: false } });
export const CounselingMedia = model('counseling_media', { name: { type: DataTypes.STRING(80), allowNull: false } });
export const AppointmentStatus = model('appointment_statuses', { name: { type: DataTypes.STRING(40), allowNull: false } });
export const FollowupStatus = model('followup_statuses', { name: { type: DataTypes.STRING(40), allowNull: false } });
export const CounselingMethod = model('counseling_methods', { name: { type: DataTypes.STRING(80), allowNull: false } });
export const ReferralSource = model('referral_sources', { name: { type: DataTypes.STRING(80), allowNull: false } });
export const SessionOutcome = model('session_outcomes', { name: { type: DataTypes.STRING(80), allowNull: false } });
export const Classroom = model('classrooms', { name: { type: DataTypes.STRING(40), allowNull: false } });
export const AcademicYear = model('academic_years', { name: { type: DataTypes.STRING(30), allowNull: false } });
export const User = model('users', { name: { type: DataTypes.STRING(120), allowNull: false }, email: { type: DataTypes.STRING(160), unique: true, allowNull: false }, password_hash: { type: DataTypes.STRING(255), allowNull: false }, role_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false } });
export const Teacher = model('teachers', { user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false }, employee_no: DataTypes.STRING(40) });
export const Student = model('students', { user_id: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false }, student_no: { type: DataTypes.STRING(40), unique: true, allowNull: false }, gender_id: DataTypes.BIGINT.UNSIGNED, classroom_id: DataTypes.BIGINT.UNSIGNED });
export const StudentClassHistory = model('student_class_histories', { student_id: DataTypes.BIGINT.UNSIGNED, classroom_id: DataTypes.BIGINT.UNSIGNED, academic_year_id: DataTypes.BIGINT.UNSIGNED });
export const CounselingCase = model('counseling_cases', { student_id: DataTypes.BIGINT.UNSIGNED, teacher_id: DataTypes.BIGINT.UNSIGNED, category_id: DataTypes.BIGINT.UNSIGNED, status_id: DataTypes.BIGINT.UNSIGNED, priority_id: DataTypes.BIGINT.UNSIGNED, referral_source_id: DataTypes.BIGINT.UNSIGNED, title: { type: DataTypes.STRING(160), allowNull: false }, description: { type: DataTypes.TEXT, allowNull: false } });
export const CounselingAppointment = model('counseling_appointments', { case_id: DataTypes.BIGINT.UNSIGNED, student_id: DataTypes.BIGINT.UNSIGNED, teacher_id: DataTypes.BIGINT.UNSIGNED, status_id: DataTypes.BIGINT.UNSIGNED, scheduled_at: DataTypes.DATE, note: DataTypes.TEXT });
export const CounselingSession = model('counseling_sessions', { appointment_id: DataTypes.BIGINT.UNSIGNED, media_id: DataTypes.BIGINT.UNSIGNED, method_id: DataTypes.BIGINT.UNSIGNED, outcome_id: DataTypes.BIGINT.UNSIGNED, summary: DataTypes.TEXT, private_note: DataTypes.TEXT });
export const CounselingNote = model('counseling_notes', { session_id: DataTypes.BIGINT.UNSIGNED, author_user_id: DataTypes.BIGINT.UNSIGNED, note: DataTypes.TEXT });
export const CounselingFollowup = model('counseling_followups', { case_id: DataTypes.BIGINT.UNSIGNED, status_id: DataTypes.BIGINT.UNSIGNED, due_at: DataTypes.DATE, note: DataTypes.TEXT });
export const CounselingAttachment = model('counseling_attachments', { session_id: DataTypes.BIGINT.UNSIGNED, file_name: DataTypes.STRING(255), file_url: DataTypes.STRING(500) });
export const Notification = model('notifications', { user_id: DataTypes.BIGINT.UNSIGNED, title: DataTypes.STRING(160), body: DataTypes.TEXT, read_at: DataTypes.DATE });

for (const [source, target, foreignKey] of [[User,Role,'role_id'],[Teacher,User,'user_id'],[Student,User,'user_id'],[Student,Gender,'gender_id'],[Student,Classroom,'classroom_id'],[StudentClassHistory,Student,'student_id'],[StudentClassHistory,Classroom,'classroom_id'],[StudentClassHistory,AcademicYear,'academic_year_id'],[CounselingCase,Student,'student_id'],[CounselingCase,Teacher,'teacher_id'],[CounselingCase,CounselingCategory,'category_id'],[CounselingCase,CaseStatus,'status_id'],[CounselingCase,CasePriority,'priority_id'],[CounselingCase,ReferralSource,'referral_source_id'],[CounselingAppointment,CounselingCase,'case_id'],[CounselingAppointment,Student,'student_id'],[CounselingAppointment,Teacher,'teacher_id'],[CounselingAppointment,AppointmentStatus,'status_id'],[CounselingSession,CounselingAppointment,'appointment_id'],[CounselingSession,CounselingMedia,'media_id'],[CounselingSession,CounselingMethod,'method_id'],[CounselingSession,SessionOutcome,'outcome_id'],[CounselingNote,CounselingSession,'session_id'],[CounselingNote,User,'author_user_id'],[CounselingFollowup,CounselingCase,'case_id'],[CounselingFollowup,FollowupStatus,'status_id'],[CounselingAttachment,CounselingSession,'session_id'],[Notification,User,'user_id']]) source.belongsTo(target,{foreignKey});
export const models = { users:User, roles:Role, teachers:Teacher, students:Student, classrooms:Classroom, academic_years:AcademicYear, counseling_cases:CounselingCase, counseling_appointments:CounselingAppointment, counseling_sessions:CounselingSession, counseling_followups:CounselingFollowup, counseling_attachments:CounselingAttachment, counseling_notes:CounselingNote, notifications:Notification, genders:Gender, case_statuses:CaseStatus, case_priorities:CasePriority, counseling_categories:CounselingCategory, counseling_media:CounselingMedia, counseling_methods:CounselingMethod, referral_sources:ReferralSource, session_outcomes:SessionOutcome, appointment_statuses:AppointmentStatus, followup_statuses:FollowupStatus, student_class_histories:StudentClassHistory };
