import Equipamento from "./equipamento";

export default function Pagina() {
  return (
    <>
      <p>Mesa de Som:</p>
      <div>
        <Equipamento nome="Microfone"/>
        <Equipamento nome="Guitarra"/>
        <Equipamento nome="Baixo"/>
        <Equipamento nome="Bateria"/>

      </div>
    </>
  );
}