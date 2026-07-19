import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <Container className="py-8 text-sm text-zinc-600">
        <p>ООО «Название компании»</p>
        <p>name@name.name</p>
      </Container>
    </footer>
  );
}
