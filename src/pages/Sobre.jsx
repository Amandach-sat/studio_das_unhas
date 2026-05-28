import styles from '../css/Sobre.module.css';
import salonInterior from '../assets/mesan.jpeg';
import { Heart, Sparkles, Shield, Award, Target, Eye } from 'lucide-react';

function Sobre() {
  return (
    <section id="sobre" className={styles.sobreSection}>
      <div className={styles.conteudoPrincipal}>
        <div className={styles.esquerda}>
          <p className={styles.subtitulo}>Sobre a Aline Nails ♡</p>
          <h2 className={styles.titulo}>
            CUIDAR DE VOCÊ<br />
            É A NOSSA <span>PAIXÃO</span>
          </h2>
          <p className={styles.descricao}>
            Aqui, cada detalhe é pensado para proporcionar uma experiência única de beleza e bem-estar. 
            Mais que unhas, entregamos autoestima, confiança e momentos só seus.
          </p>
          
          <div className={styles.valores}>
            <div className={styles.valorItem}>
              <div className={styles.valorIcone}><Heart size={20} /></div>
              <span>Cuidado</span>
            </div>
            <div className={styles.valorItem}>
              <div className={styles.valorIcone}><Award size={20} /></div>
              <span>Qualidade</span>
            </div>
            <div className={styles.valorItem}>
              <div className={styles.valorIcone}><Shield size={20} /></div>
              <span>Confiança</span>
            </div>
            <div className={styles.valorItem}>
              <div className={styles.valorIcone}><Sparkles size={20} /></div>
              <span>Paixão</span>
            </div>
          </div>

          <button className={styles.btnHistoria}>Conheça nossa história</button>
        </div>

        <div className={styles.direita}>
          <img 
            src={salonInterior} 
            alt="Interior elegante do salão Aline Nails" 
            className={styles.imagemArqueada} 
          />
        </div>
      </div>

      <div className={styles.missaoVisao}>
        <div className={styles.boxInfo}>
          <h3><Target size={22} /> Nossa Missão</h3>
          <p>
            Oferecer serviços de manicure com excelência, proporcionando bem-estar, 
            autoestima e confiança para cada cliente, em um ambiente que inspira e acolhe.
          </p>
        </div>
        <div className={styles.boxInfo}>
          <h3><Eye size={22} /> Nossa Visão</h3>
          <p>
            Ser referência em beleza, cuidado e atendimento personalizado, inspirando 
            mulheres todos os dias a expressarem sua melhor versão através de unhas impecáveis.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Sobre;