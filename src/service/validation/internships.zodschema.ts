import { z } from "zod";

export const internshipSchema = z.object({
    int_student: z.string().min(1, { message: "L'étudiant est requis." }),
    int_company: z.string().min(1, { message: "La compagnie est requise." }),
    int_startdate: z.coerce.date().refine(date => !isNaN(date.getTime()), {
        message: "La date de début est requise ou invalide.",
    }),
    int_enddate: z.coerce.date().refine(date => !isNaN(date.getTime()), {
        message: "La date de fin est requise ou invalide.",
    }),
    int_position: z.string().optional(),
    int_missions: z.string().optional(),
    int_evaluation: z.string().optional(),
});

export type InternshipFormData = z.infer<typeof internshipSchema>;
