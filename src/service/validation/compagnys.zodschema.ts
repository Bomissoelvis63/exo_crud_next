import { z } from "zod";

export const compagnysZodSchema = z.object({
    comp_name: z.string().min(1),
    comp_email: z.email(),
    comp_phone: z.string().optional(),
    comp_address: z.string().optional(),
    comp_sector: z.string().min(1),
    comp_logo_url: z.string().url().optional(),
    comp_type: z.enum(["startup", "pmE", "grande_entreprise"]),
    create_ui: z.string().min(1), // ObjectId as string
    update_ui: z.string().min(1),
    create_date: z.date().optional(),
    update_date: z.date().optional(),
});
