import Header from "@/components/Header";
import Sobre from "@/components/Sobre";
import Servico from "@/components/Servico";
import Contato from "@/components/Contato";
import Rodape from "@/components/Rodape";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Sobre />
        <Servico />
        <Contato />
      </main>
      <Rodape />
    </>
  );
}
