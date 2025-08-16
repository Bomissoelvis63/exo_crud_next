import { z } from "zod";

export const schoolsZodSchema = z.object({
    scho_name: z.string().min(1),
    scho_email: z.email(),
    scho_phone: z.string().optional(),
    scho_address: z.string().optional(),
    scho_country: z.string().min(1),
    scho_type: z.enum(["public", "privé"]),
    scho_logo_url: z.string().url().optional(),
    create_ui: z.string().min(1),
    update_ui: z.string().min(1),
    create_date: z.date().optional(),
    update_date: z.date().optional(),
});
