import styles from '../css/Depoimentos.module.css';
import { Star } from 'lucide-react';

function Depoimentos({ onOpenBooking }) {
  const depoimentos = [
    {
      id: 1,
      texto: "Atendimento impecável e resultado perfeito! Saio sempre feliz e com as unhas maravilhosas.",
      estrelas: 5,
      autor: "Juliana S."
    },
    {
      id: 2,
      texto: "Ambiente acolhedor, meninas atenciosas e muito talentosas. Super indico!",
      estrelas: 5,
      autor: "Mariana T."
    },
    {
      id: 3,
      texto: "Melhor esmaltação em gel que já fiz! Dura demais e fica linda do começo ao fim.",
      estrelas: 5,
      autor: "Carolina A."
    }
  ];

  return (
    <section id="depoimentos" className={styles.depoimentosSection}>
      <div className={styles.cabecalho}>
        <p className={styles.subtitulo}>Depoimentos ♡</p>
        <h2 className={styles.titulo}>O QUE NOSSAS CLIENTES <span>DIZEM</span></h2>
        <p className={styles.subtexto}>A satisfação de quem vive a experiência Aline Nails.</p>
      </div>

      <div className={styles.gridDepoimentos}>
        {depoimentos.map((dep) => (
          <div key={dep.id} className={styles.cardDepoimento}>
            <span className={styles.aspas}>“</span>
            <p className={styles.textoDepoimento}>{dep.texto}</p>
            <div className={styles.estrelas}>
              {[...Array(dep.estrelas)].map((_, i) => (
                <Star key={i} size={16} fill="#ffb800" stroke="none" />
              ))}
            </div>
            <h4 className={styles.autor}>{dep.autor}</h4>
          </div>
        ))}
      </div>

      <div className={styles.bannerCTA}>
        <h3 className={styles.textoCTA}>VENHA VIVER ESSA EXPERIÊNCIA!</h3>
        <button onClick={onOpenBooking} className={styles.btnAgendarCTA}>AGENDAR HORÁRIO</button>
      </div>
    </section>
  );
}

export default Depoimentos;