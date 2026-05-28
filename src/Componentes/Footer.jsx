import styles from '../css/Footer.module.css';
import { FaInstagram, FaFacebook, FaTwitter, FaWhatsapp, FaHeart } from 'react-icons/fa'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.conteudo}>
        <div className={styles.colunaMarca}>
          <div className={styles.logoTexto}>
            Aline <br /><small>NAILS</small>
          </div>
          <p className={styles.marcaDesc}>
            Beleza que inspira, cuidado que transforma.
          </p>
        </div>

        <div className={styles.colunaLinks}>
          <h3>NAVEGAÇÃO</h3>
          <ul>
            <li><a href="#">Início</a></li>
            <li><a href="#sobre">Sobre</a></li>
            <li><a href="#servicos">Serviços</a></li>
            <li><a href="#depoimentos">Depoimentos</a></li>
            <li><a href="#contato">Contato</a></li>
          </ul>
        </div>

        <div className={styles.colunaContato}>
          <h3>CONTATO</h3>
          <div className={styles.contatoItems}>
            <div className={styles.contatoItem}>
              <FaWhatsapp size={14} />
              <span>(11) 94795-0395</span>
            </div>
          </div>
        </div>

        <div className={styles.colunaSociais}>
          <h3>SIGA-NOS</h3>
          <div className={styles.sociaisRow}>
            <a href="#" className={styles.socialIcone} aria-label="WhatsApp"><FaWhatsapp size={18} /></a>
          </div>
        </div>
      </div>

      <div className={styles.linhaDivisoria}></div>

      <div className={styles.rodapeBottom}>
        <span>© {new Date().getFullYear()} Aline Nails. Todos os direitos reservados.</span>
        <div className={styles.desenvolvedor}>
          <span>Desenvolvido com</span>
          <FaHeart size={14} color="#c0607a" fill="#c0607a" />
        </div>
      </div>
    </footer>
  );
}

export default Footer;
