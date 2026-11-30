
import RequestForm from "./components/RequestForm";

export default function Home() {
  return (
    <main className="page">
      <section className="intro">
        <p className="eyebrow">IT COLLEGE · CONSULTATION</p>
        <h1>Запис на консультацію</h1>
        <p className="intro-description">
          Маєте запитання щодо веброзробки? Заповніть форму,
          оберіть тему та надішліть запит на консультацію.
        </p>
      </section>

      <RequestForm />
    </main>
  );
}
