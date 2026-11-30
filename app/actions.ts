
"use server";

import { z } from "zod";

const requestSchema = z.object({
  fullName: z.string().trim().min(2, "Введіть щонайменше 2 символи"),
  email: z.string().trim().email("Введіть коректну електронну пошту"),
  topic: z.enum(["HTML", "CSS", "Next.js"]),
  details: z.string().trim().min(10, "Запитання має містити щонайменше 10 символів"),
});

export type FormState = {
  success: boolean;
  message: string;
  errors: {
    fullName?: string[];
    email?: string[];
    topic?: string[];
    details?: string[];
  };
};

export async function submitRequest(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const result = requestSchema.safeParse({
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    topic: formData.get("topic"),
    details: formData.get("details"),
  });

  if (!result.success) {
    return {
      success: false,
      message: "Виправте помилки у формі.",
      errors: z.flattenError(result.error).fieldErrors,
    };
  }

  return {
    success: true,
    message: "Запит на консультацію перевірено!",
    errors: {},
  };
}
