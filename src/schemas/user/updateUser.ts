import z from "zod";


export const updateUserSchema = z.object({
    nickname: z.string().min(1).max(10),
    email: z.string(),
    phoneNumber: z.string().min(12).max(13),
});

export type UpdateUserInputType = z.infer<typeof updateUserSchema>;