import { useState } from 'react'
import './App.css'
import Header from './Componentes/Header';
import Inicio from './pages/Inicio';
import Sobre from './pages/Sobre';
import Servicos from './pages/Serviços';
import Depoimentos from './pages/Depoimentos';
import Contato from './pages/Contato';
import Footer from './Componentes/Footer';
import Agendar from './pages/Agendar';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const abrirAgendamento = () => {
    setIsBookingOpen(true);
  };

  return (
    <>
      <Header onOpenBooking={abrirAgendamento} />
      <main>
        <Inicio onOpenBooking={abrirAgendamento} />
        <Sobre />
        <Servicos onOpenBooking={abrirAgendamento} />
        <Depoimentos onOpenBooking={abrirAgendamento} />
        <Contato />
      </main>
      <Footer />
      <Agendar isOpen={isBookingOpen} onClose={() => setIsBookingOpen(false)} />
    </>
  );
}

export default App;
