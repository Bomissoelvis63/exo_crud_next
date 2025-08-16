// // utils/mappers.ts
// import { Student } from "@/service/models/student.model";
// import { Schools } from "@/service/models/school.model";
// import { Company } from "@/service/models/company.model";
// import { IUser } from "./types/user.type";
// import Users from "./models/user.model";

// export const userToDTO = (user: IUser) => ({
//     id: Users._id,
//     user_firstName: user.user_firstName,
//     user_lastName: user.user_lastName,
//     user_email: user.user_email,
//     user_phone: user.user_phone,
//     user_address: user.user_address,
//     user_avatar_url: user.user_avatar_url,
//     user_role: user.user_role,
//     user_nature: user.user_nature,
//     user_type: user.user_type,
//     createdAt: user.createdAt, // au lieu de create_date
//     updatedAt: user.updatedAt, // au lieu de update_date
// });

// export const schoolToDTO = (school: Schools) => ({
//     id: school._id,
//     scho_name: school.scho_name,
//     scho_email: school.scho_email,
//     scho_phone: school.scho_phone,
//     scho_address: school.scho_address,
//     scho_country: school.scho_country,
//     scho_type: school.scho_type,
//     scho_logo_url: school.scho_logo_url,
//     createdAt: school.createdAt, // au lieu de create_date
//     updatedAt: school.updatedAt, // au lieu de update_date
// });

// export const studentToDTO = (student: Student) => ({
//     id: student._id,
//     stud_first_name: student.stud_first_name,
//     stud_last_name: student.stud_last_name,
//     stud_email: student.stud_email,
//     stud_phone: student.stud_phone,
//     stud_birth_date: student.stud_birthdate,
//     stud_gender: student.stud_gender,
//     stud_level: student.stud_level,
//     stud_school: student.stud_school, // ou bien utiliser `.populate()` si besoin
//     createdAt: student.createdAt, // au lieu de create_date
//     updatedAt: student.updatedAt, // au lieu de update_date
// });

// export const companyToDTO = (comp: Company) => ({
//     id: comp._id,
//     comp_name: comp.comp_name,
//     comp_email: comp.comp_email,
//     comp_phone: comp.comp_phone,
//     comp_address: comp.comp_address,
//     comp_sector: comp.comp_sector,
//     comp_logo_url: comp.comp_logo_url,
//     comp_type: comp.comp_type,
//     create_dcreatedAtate: comp.createdAt,
//     updatedAt: comp.updatedAt,
// });
