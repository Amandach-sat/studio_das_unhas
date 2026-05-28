import Diferencial from "../Componentes/Diferencial";
import Section1 from "../Componentes/Section1";

function Inicio({ onOpenBooking }) {
  return (
    <div id="inicio">
      <Section1 onOpenBooking={onOpenBooking} />
      <Diferencial />
    </div>
  );
}

export default Inicio;