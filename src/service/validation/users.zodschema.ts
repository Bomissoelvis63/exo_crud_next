import { z } from "zod";

export const usersSignupZodSchema = z.object({
    user_firstName: z
        .string()
        .min(2, { message: 'Name must be at least 2 characters long.' })
        .trim(),
    user_lastName: z
        .string()
        .min(2, { message: 'Name must be at least 2 characters long.' })
        .trim(),
    user_email: z.string().email({ message: 'Please enter a valid email.' }).trim(),
    user_password: z
        .string()
        .min(8, { message: 'Be at least 8 characters long' })
        .regex(/[a-zA-Z]/, { message: 'Contain at least one letter.' })
        .regex(/[0-9]/, { message: 'Contain at least one number.' })
        .regex(/[^a-zA-Z0-9]/, {
            message: 'Contain at least one special character.',
        })
        .trim(),
    user_phone: z
        .string()
        .regex(/[0-9]/, {
            message: 'Phone number must contain only digits.',
        })
        .trim()
        .min(8, { message: 'Phone number must be at least 8 characters long.' })
        .max(15, { message: 'Phone number must be at most 15 characters long.' }),
    user_address: z.string().trim(),
    user_avatar_url: z.string().url().optional(),
    user_role: z
    .string()
    .min(5, { message: 'Role is required.' })
    .trim(),
    user_nature: z.string().refine(
        (value) => ['student', 'school', 'company'].includes(value),
        {
            message: 'Nature must be one of: student, school, company.',
        },
    ),
    user_type: z.string().refine(
        (value) => ['lambdaUsers', 'adminUsers'].includes(value),
        {
            message: 'Type must be one of: lambdaUsers, adminUsers.',
        },
    ),
        
});

// export type FormState =
//     | {
//         errors?: {
//             name?: string[]
//             email?: string[]
//             password?: string[]
//         }
//         message?: string
//     }
//     | undefined

export type FormState = 
    | {
        errors?: {
            user_firstName?: string[]
            user_lastName?: string[]
            user_email?: string[]
            user_password?: string[]
            user_phone?: string[]
            user_address?: string[]
        }
        message?: string
    }
    | undefined;    
