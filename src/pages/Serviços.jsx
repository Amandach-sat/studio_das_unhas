import styles from '../css/Serviços.module.css';
import manicureImg from '../assets/vinho1.jpeg';
import gelNailsImg from '../assets/marron2.jpeg';
import nailArtImg from '../assets/lua3.jpeg';
import extensionsImg from '../assets/bege3.jpeg';
import { Calendar, RefreshCw, Sparkles, Shield, Trash2 } from 'lucide-react';

function Servicos({ onOpenBooking }) {
  const principais = [
    {
      img: manicureImg,
      nome: "MANICURE",
      desc: "Cuidado completo para unhas sempre lindas e saudáveis.",
      preco: "R$ 40,00"
    },
    {
      img: gelNailsImg,
      nome: "ESMALTAÇÃO EM GEL",
      desc: "Mais brilho, mais duração e um acabamento perfeito.",
      preco: "R$ 70,00"
    },
    {
      img: nailArtImg,
      nome: "NAIL ART",
      desc: "Unhas decoradas do seu jeito, com criatividade e estilo.",
      preco: "A partir de R$ 70,00"
    },
    {
      img: extensionsImg,
      nome: "ALONGAMENTO DE UNHAS",
      desc: "Alongamento com técnica e segurança para você arrasar.",
      preco: "A partir de R$ 120,00"
    }
  ];

  const adicionais = [
    {
      icone: <RefreshCw size={24} />,
      nome: "MANUTENÇÃO",
      desc: "Manutenção do alongamento para manter suas unhas perfeitas.",
      preco: "A partir de R$ 80,00"
    },
    {
      icone: <Sparkles size={24} />,
      nome: "SPA DAS MÃOS",
      desc: "Hidratação profunda e cuidado completo para suas mãos.",
      preco: "R$ 60,00"
    },
    {
      icone: <Shield size={24} />,
      nome: "BLINDAGEM",
      desc: "Proteção extra para unhas naturais, mais fortes e resistentes.",
      preco: "R$ 70,00"
    },
    {
      icone: <Trash2 size={24} />,
      nome: "REMOÇÃO DE GEL",
      desc: "Remoção segura e delicada do esmalte em gel.",
      preco: "R$ 60,00"
    }
  ];

  return (
    <section id="servicos" className={styles.servicosSection}>
      <div className={styles.cabecalho}>
        <p className={styles.subtitulo}>Nossos Serviços ♡</p>
        <h2 className={styles.titulo}>BELEZA EM CADA <span>DETALHE</span></h2>
      </div>

      <div className={styles.gridPrincipais}>
        {principais.map((serv, index) => (
          <div key={index} className={styles.cardPrincipal}>
            <img src={serv.img} alt={serv.nome} className={styles.imagemCard} />
            <div className={styles.conteudoCard}>
              <h3 className={styles.nomeServico}>{serv.nome}</h3>
              <p className={styles.descricaoServico}>{serv.desc}</p>
              <p className={styles.precoServico}>{serv.preco}</p>
              <button onClick={onOpenBooking} className={styles.btnSaibaMais}>SAIBA MAIS</button>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.gridAdicionais}>
        {adicionais.map((serv, index) => (
          <div key={index} className={styles.cardAdicional}>
            <div className={styles.iconeAdicional}>{serv.icone}</div>
            <h3 className={styles.nomeAdicional}>{serv.nome}</h3>
            <p className={styles.descricaoAdicional}>{serv.desc}</p>
            <p className={styles.precoAdicional}>{serv.preco}</p>
          </div>
        ))}
      </div>

      <div className={styles.bannerCTA}>
        <div className={styles.infoCTA}>
          <div className={styles.iconeCTA}>
            <Calendar size={32} />
          </div>
          <div className={styles.textoCTA}>
            <h3 className={styles.tituloCTA}>PRONTA PARA REALÇAR A SUA BELEZA?</h3>
            <p className={styles.descCTA}>Agende seu horário e viva essa experiência!</p>
          </div>
        </div>
        <button onClick={onOpenBooking} className={styles.btnAgendarCTA}>
          <Calendar size={18} /> AGENDAR HORÁRIO
        </button>
      </div>
    </section>
  );
}

export default Servicos;