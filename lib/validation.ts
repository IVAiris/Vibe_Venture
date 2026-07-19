import { z } from "zod";

const contactPattern =
  /^(?:[^\s@]+@[^\s@]+\.[^\s@]+|[\d+()\-\s]{7,})$/;

export const applicationSchema = z.object({
  founderName: z.string().trim().min(1, "Укажите имя основателя"),
  contact: z
    .string()
    .trim()
    .min(1, "Укажите контакт для связи")
    .regex(contactPattern, "Укажите email или телефон в понятном формате"),
  projectName: z.string().trim().min(1, "Укажите название проекта"),
  stage: z.enum([
    "Идея",
    "Есть прототип",
    "Есть MVP",
    "Есть первые пользователи",
  ]),
  problemDescription: z
    .string()
    .trim()
    .min(10, "Опишите проблему подробнее (минимум 10 символов)"),
  demoLink: z
    .string()
    .trim()
    .url("Некорректная ссылка")
    .optional()
    .or(z.literal("")),
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
