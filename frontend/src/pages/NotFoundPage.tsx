import { Link } from "react-router";
import { Header } from "../components/Header";
import { Layout } from "../components/Layout";

export function NotFoundPage() {
  return (
    <Layout header={<Header />}>
      <section>
        <h2>Page introuvable</h2>
        <p>
          <Link to="/feed">Retourner au fil</Link>
        </p>
      </section>
    </Layout>
  );
}
