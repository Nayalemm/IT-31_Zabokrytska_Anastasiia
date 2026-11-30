
"use client";

import { useActionState } from "react";
import { submitRequest, type FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitRequest,
    initialState
  );

  return (
    <form action={formAction} className="request-form" noValidate>
      <div className="form-field">
        <label htmlFor="fullName">ПІБ студента</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Введіть ваше ім’я та прізвище"
          aria-invalid={Boolean(state.errors.fullName?.[0])}
        />
        {state.errors.fullName?.[0] && (
          <p className="field-error">{state.errors.fullName[0]}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="email">Електронна пошта</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="example@gmail.com"
          aria-invalid={Boolean(state.errors.email?.[0])}
        />
        {state.errors.email?.[0] && (
          <p className="field-error">{state.errors.email[0]}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="topic">Тема консультації</label>
        <select
          id="topic"
          name="topic"
          defaultValue=""
          aria-invalid={Boolean(state.errors.topic?.[0])}
        >
          <option value="" disabled>
            Оберіть тему
          </option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="Next.js">Next.js</option>
        </select>
        {state.errors.topic?.[0] && (
          <p className="field-error">{state.errors.topic[0]}</p>
        )}
      </div>

      <div className="form-field">
        <label htmlFor="details">Ваше запитання</label>
        <textarea
          id="details"
          name="details"
          rows={5}
          placeholder="Опишіть, що саме вас цікавить..."
          aria-invalid={Boolean(state.errors.details?.[0])}
        />
        {state.errors.details?.[0] && (
          <p className="field-error">{state.errors.details[0]}</p>
        )}
      </div>

      <button type="submit" disabled={isPending}>
        {isPending ? "Надсилання..." : "Надіслати запит"}
      </button>

      {state.message && (
        <p
          aria-live="polite"
          className={state.success ? "success-message" : "form-message"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
