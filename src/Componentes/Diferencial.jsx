import styles from '../css/Diferencial.module.css';

function Diferencial() {
  const items = [
    { icone: "💅", titulo: "PRODUTOS\nDE QUALIDADE", descricao: "Trabalhamos com as melhores marcas do mercado." },
    { icone: "🤍", titulo: "ATENDIMENTO\nPERSONALIZADO", descricao: "Cada cliente é única e merece um cuidado especial." },
    { icone: "💎", titulo: "PROFISSIONAIS\nQUALIFICADAS", descricao: "Experiência e atualização constante para o seu melhor." },
    { icone: "✨", titulo: "AMBIENTE\nACONCHEGANTE", descricao: "Um espaço feito para você se sentir bem." },
  ];

  return (
    <section className={styles.section}>
      {items.map((item, i) => (
        <div key={i} className={styles.card}>
          <div className={styles.icone}>{item.icone}</div>
          <h3>{item.titulo}</h3>
          <p>{item.descricao}</p>
        </div>
      ))}
    </section>
  );
}

export default Diferencial;
