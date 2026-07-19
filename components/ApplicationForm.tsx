"use client";

import { useState } from "react";
import { applicationSchema } from "@/lib/validation";

type FieldErrors = Partial<Record<string, string>>;

export default function ApplicationForm() {
  const [founderName, setFounderName] = useState("");
  const [contact, setContact] = useState("");
  const [projectName, setProjectName] = useState("");
  const [stage, setStage] = useState("Идея");
  const [problemDescription, setProblemDescription] = useState("");
  const [demoLink, setDemoLink] = useState("");

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState("");

  const formState = {
    founderName,
    contact,
    projectName,
    stage,
    problemDescription,
    demoLink,
  };

  const resetForm = () => {
    setFounderName("");
    setContact("");
    setProjectName("");
    setStage("Идея");
    setProblemDescription("");
    setDemoLink("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setServerError("");

    const clientResult = applicationSchema.safeParse(formState);
    if (!clientResult.success) {
      const flattened = clientResult.error.flatten().fieldErrors;
      const nextErrors: FieldErrors = {};
      for (const key in flattened) {
        const messages = flattened[key as keyof typeof flattened];
        if (messages && messages.length > 0) {
          nextErrors[key] = messages[0];
        }
      }
      setFieldErrors(nextErrors);
      setStatus("error");
      return;
    }

    setFieldErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        setFieldErrors(data.fieldErrors ?? {});
        setServerError(data.error ?? "Не удалось отправить заявку");
        setStatus("error");
        return;
      }

      setStatus("success");
      resetForm();
    } catch {
      setServerError("Не удалось отправить заявку, попробуйте позже");
      setStatus("error");
    }
  };

  return (
    <form className="mt-8 flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">Имя основателя *</label>
        <input
          value={founderName}
          onChange={(e) => setFounderName(e.target.value)}
          disabled={status === "submitting"}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
        {fieldErrors.founderName && (
          <p className="text-sm text-red-600">{fieldErrors.founderName}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">
          Контакт для связи — email или телефон *
        </label>
        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          disabled={status === "submitting"}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
        {fieldErrors.contact && (
          <p className="text-sm text-red-600">{fieldErrors.contact}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">Название проекта *</label>
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          disabled={status === "submitting"}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
        {fieldErrors.projectName && (
          <p className="text-sm text-red-600">{fieldErrors.projectName}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">Стадия проекта *</label>
        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
          disabled={status === "submitting"}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        >
          <option>Идея</option>
          <option>Есть прототип</option>
          <option>Есть MVP</option>
          <option>Есть первые пользователи</option>
        </select>
        {fieldErrors.stage && (
          <p className="text-sm text-red-600">{fieldErrors.stage}</p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">
          Кратко опишите проблему, которую решаете *
        </label>
        <textarea
          value={problemDescription}
          onChange={(e) => setProblemDescription(e.target.value)}
          rows={4}
          disabled={status === "submitting"}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
        {fieldErrors.problemDescription && (
          <p className="text-sm text-red-600">
            {fieldErrors.problemDescription}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">
          Ссылка на демо или репозиторий
        </label>
        <input
          value={demoLink}
          onChange={(e) => setDemoLink(e.target.value)}
          disabled={status === "submitting"}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
        {fieldErrors.demoLink && (
          <p className="text-sm text-red-600">{fieldErrors.demoLink}</p>
        )}
      </div>

      {status === "error" && serverError && (
        <p className="text-sm text-red-600">{serverError}</p>
      )}
      {status === "success" && (
        <p className="text-sm text-green-700">
          Заявка отправлена. Мы свяжемся с вами по указанному контакту.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="mt-2 w-fit rounded-full bg-amber-400 px-6 py-2.5 text-sm font-medium text-zinc-900 disabled:opacity-70"
      >
        {status === "submitting" ? "Отправка..." : "Отправить заявку"}
      </button>
    </form>
  );
}
