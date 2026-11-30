
import RequestForm from "../components/RequestForm";

export default function FormPage() {
  return (
    <main className="form-page">
      <div className="form-heading">
        <p className="subtitle">SHOPLY BEAUTY</p>
        <h1>Оформлення замовлення</h1>
        <p>Залиш свої контактні дані, і ми зв'яжемося з тобою</p>
      </div>

      <RequestForm />
    </main>
  );
}
