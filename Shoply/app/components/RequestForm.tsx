
"use client";

import { useActionState } from "react";
import { submitOrder, FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
};

export default function RequestForm() {
  const [state, formAction, pending] = useActionState(
    submitOrder,
    initialState
  );

  return (
    <form action={formAction} className="request-form">
      <label htmlFor="name">Ваше ім'я</label>
      <input
        id="name"
        name="name"
        type="text"
        placeholder="Введіть ім'я"
        required
        minLength={2}
      />

      <label htmlFor="email">Електронна пошта</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="example@gmail.com"
        required
      />

      <label htmlFor="phone">Номер телефону</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        placeholder="+380..."
        required
        minLength={7}
      />

      <label htmlFor="product">Який товар вас цікавить?</label>
      <input
        id="product"
        name="product"
        type="text"
        placeholder="Назва косметичного засобу"
        required
      />

      <button type="submit" disabled={pending}>
        {pending ? "Надсилання..." : "Оформити замовлення"}
      </button>

      {state.message && (
        <p className={state.success ? "success-message" : "error-message"}>
          {state.message}
        </p>
      )}
    </form>
  );
}
