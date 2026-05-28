import { useState } from 'react';
import styles from '../css/Contato.module.css';
import { FaInstagram, FaFacebook, FaTwitter, FaWhatsapp } from 'react-icons/fa'
import { FaClock } from 'react-icons/fa'
function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    whatsapp: '',
    email: '',
    mensagem: ''
  });
  
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Contato enviado:", formData);
    setEnviado(true);
    setTimeout(() => {
      setEnviado(false);
      setFormData({ nome: '', whatsapp: '', email: '', mensagem: '' });
    }, 4000);
  };

  return (
    <section id="contato" className={styles.contatoSection}>
      <div className={styles.cabecalho}>
        <p className={styles.subtitulo}>Fale Conosco ♡</p>
        <h2 className={styles.titulo}>VAMOS <span>CONVERSAR?</span></h2>
        <p className={styles.subtexto}>Entre em contato para tirar suas dúvidas ou solicitar orçamentos.</p>
      </div>

      <div className={styles.conteudo}>
        <div className={styles.esquerdaInfo}>
          <div className={styles.infoCards}>
            <div className={styles.infoCard}>
              <div className={styles.iconeBox}><FaWhatsapp size={20} /></div>
              <div className={styles.cardTexto}>
                <h4>WHATSAPP</h4>
                <p>(11) 94795-0395</p>
              </div>
            </div>
          </div>

          <div className={styles.horariosPanel}>
            <div className={styles.horariosHeader}>
              <FaClock size={22} />
              <h3>Horário de Atendimento</h3>
            </div>
            <div className={styles.horariosList}>
              <div className={styles.horariosItem}>
                <span>Segunda a Sexta</span>
                <span>09h às 19h</span>
              </div>
              <div className={styles.horariosItem}>
                <span>Sábado</span>
                <span>09h às 16h</span>
              </div>
              <div className={styles.horariosItem}>
                <span>Domingo</span>
                <span>Fechado</span>
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className={styles.direitaForm}>
          {enviado ? (
            <div style={{ textAlign: 'center', padding: '2rem', color: '#c0607a', fontWeight: 'bold' }}>
              Mensagem enviada com sucesso! Entraremos em contato em breve. ♡
            </div>
          ) : (
            <>
              <div className={styles.formGroup}>
                <input
                  type="text"
                  name="nome"
                  placeholder="Nome completo"
                  value={formData.nome}
                  onChange={handleChange}
                  required
                />
              </div>
              
              <div className={styles.formGroup}>
                <input
                  type="tel"
                  name="whatsapp"
                  placeholder="WhatsApp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="E-mail"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <textarea
                  name="mensagem"
                  rows="5"
                  placeholder="Mensagem"
                  value={formData.mensagem}
                  onChange={handleChange}
                  required
                ></textarea>
              </div>

              <button type="submit" className={styles.btnEnviar}>ENVIAR MENSAGEM</button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

export default Contato;
