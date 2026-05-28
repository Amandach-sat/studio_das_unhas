import styles from '../css/Section1.module.css';
import heroNails from '../assets/hero_nails.png';

function Section1({ onOpenBooking }) {
    return (
        <section className={styles.section1}>
            <div className={styles.esquerda}>
        <p className={styles.subtitulo}>Unhas que expressam ♡</p>
        <h1>
          SUA MELHOR <br />
          <span>VERSÃO</span>
        </h1>
        <div className={styles.linha}></div>
        <p className={styles.descricao}>
          Beleza, cuidado e delicadeza em cada detalhe <br />
          para realçar ainda mais a sua autoestima.
        </p>
        <div className={styles.botoes}>
          <button onClick={onOpenBooking} className={styles.btnPrimario}> Agendar Horário</button>
          <a href="#servicos" className={styles.btnSecundario}>Conheça nossos serviços</a>
        </div>
      </div>
      <div className={styles.direita}>
        <img src={heroNails} alt="Unhas com manicure premium rosa" className={styles.fotoHero} />
      </div>
        </section>
    );
}
export default Section1;
