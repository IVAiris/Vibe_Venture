"use client";

import { useState } from "react";

export default function ApplicationForm() {
  const [founderName, setFounderName] = useState("");
  const [contact, setContact] = useState("");
  const [projectName, setProjectName] = useState("");
  const [stage, setStage] = useState("Идея");
  const [problemDescription, setProblemDescription] = useState("");
  const [demoLink, setDemoLink] = useState("");

  const formState = {
    founderName,
    contact,
    projectName,
    stage,
    problemDescription,
    demoLink,
  };

  return (
    <form className="mt-8 flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">Имя основателя *</label>
        <input
          value={founderName}
          onChange={(e) => setFounderName(e.target.value)}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">
          Контакт для связи — email или телефон *
        </label>
        <input
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">Название проекта *</label>
        <input
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">Стадия проекта *</label>
        <select
          value={stage}
          onChange={(e) => setStage(e.target.value)}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        >
          <option>Идея</option>
          <option>Есть прототип</option>
          <option>Есть MVP</option>
          <option>Есть первые пользователи</option>
        </select>
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">
          Кратко опишите проблему, которую решаете *
        </label>
        <textarea
          value={problemDescription}
          onChange={(e) => setProblemDescription(e.target.value)}
          rows={4}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm text-zinc-700">
          Ссылка на демо или репозиторий
        </label>
        <input
          value={demoLink}
          onChange={(e) => setDemoLink(e.target.value)}
          className="rounded-lg border border-zinc-300 px-4 py-2.5 text-zinc-900 disabled:bg-zinc-50"
        />
      </div>

      <button
        type="button"
        onClick={() => console.log(formState)}
        className="mt-2 w-fit rounded-full bg-amber-400 px-6 py-2.5 text-sm font-medium text-zinc-900 disabled:opacity-70"
      >
        Отправить заявку
      </button>
    </form>
  );
}
