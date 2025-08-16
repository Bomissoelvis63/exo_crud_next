import { z } from "zod";

export const studentsZodSchema = z.object({
    stud_first_name: z.string().min(1),
    stud_last_name: z.string().min(1),
    stud_email: z.email(),
    stud_phone: z.string().optional(),
    stud_birth_date: z.date().optional(),
    stud_gender: z.enum(["homme", "femme", "autre"]),
    stud_level: z.string().min(1),
    stud_school: z.string().min(1), // ObjectId as string
    create_ui: z.string().min(1),
    update_ui: z.string().min(1),
    create_date: z.date().optional(),
    update_date: z.date().optional(),
});
