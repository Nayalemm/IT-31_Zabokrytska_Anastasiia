
"use server";

export interface FormState {
  success: boolean;
  message: string;
}

export async function submitOrder(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const product = String(formData.get("product") || "").trim();

  if (!name || !email || !phone || !product) {
    return {
      success: false,
      message: "Будь ласка, заповніть усі поля.",
    };
  }

  if (name.length < 2) {
    return {
      success: false,
      message: "Ім'я має містити щонайменше 2 символи.",
    };
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return {
      success: false,
      message: "Введіть коректну електронну пошту.",
    };
  }

  if (phone.length < 7) {
    return {
      success: false,
      message: "Введіть коректний номер телефону.",
    };
  }

  return {
    success: true,
    message: `Дякуємо, ${name}! Ваше замовлення "${product}" прийнято. Ми зв'яжемося з вами найближчим часом.`,
  };
}
