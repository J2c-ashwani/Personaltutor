'use server'

import { z } from "zod";

const LeadSchema = z.object({
    parentName: z.string().min(1, "Name is required"),
    studentClass: z.string().min(1, "Class is required"),
    subject: z.string().min(1, "Subject is required"),
    area: z.string().default("Singapura"),
    preferredTime: z.string().min(1, "Preferred time is required"),
    message: z.string().optional(),
});

export async function submitLead(prevState: unknown, formData: FormData) {
    const rawData = {
        parentName: formData.get("parentName"),
        studentClass: formData.get("studentClass"),
        subject: formData.get("subject"),
        area: formData.get("area"),
        preferredTime: formData.get("preferredTime"),
        message: formData.get("message"),
    };

    const validatedFields = LeadSchema.safeParse(rawData);

    if (!validatedFields.success) {
        return {
            success: false,
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Please fix the errors below.",
        };
    }

    // TODO: Send email
    console.log("LEAD RECEIVED:", validatedFields.data);

    // Return success
    return {
        success: true,
        message: "Thank you! Shabana will call you back shortly.",
    };
}
