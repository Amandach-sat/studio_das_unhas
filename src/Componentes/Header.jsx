import styles from '../css/Header.module.css';

function Header({ onOpenBooking }) {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <span className={styles.logoTexto}>Aline <br/><small>NAILS</small></span>
      </div>
      <nav className={styles.nav}>
        <ul>
          <li><a href="#">Início</a></li>
          <li><a href="#sobre">Sobre</a></li>
          <li><a href="#servicos">Serviços</a></li>
          <li><a href="#depoimentos">Depoimentos</a></li>
          <li><a href="#contato">Contato</a></li>
        </ul>
      </nav>
      <button onClick={onOpenBooking} className={styles.btnAgendar}> Agendar Horário</button>
    </header>
  );
}

export default Header;