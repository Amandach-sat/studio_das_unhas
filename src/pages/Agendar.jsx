import { useState, useEffect } from 'react';
import styles from '../css/Agendar.module.css';
import { X, Calendar as CalIcon, User, Clock, Check, ArrowLeft, ArrowRight } from 'lucide-react';

function Agendar({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [passo, setPasso] = useState(1);
  
  // Form State
  const [servico, setServico] = useState('Manicure');
  const [profissional, setProfissional] = useState('Qualquer profissional');
  const [observacoes, setObservacoes] = useState('');
  
  // Date State
  const [dataSelecionada, setDataSelecionada] = useState(null);
  const [horaSelecionada, setHoraSelecionada] = useState(null);
  
  // Contact State
  const [nome, setNome] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');

  // Calendar setup (May/June 2026)
  const today = new Date(2026, 4, 28); // May 28, 2026 based on system time
  const [ano, setAno] = useState(2026);
  const [mes, setMes] = useState(4); // 4 = May in JS Date (0-indexed)

  const nomesMeses = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const mudarMes = (direcao) => {
    if (direcao === 'proximo') {
      if (mes === 11) {
        setMes(0);
        setAno(ano + 1);
      } else {
        setMes(mes + 1);
      }
    } else {
      // Don't go before current month (May 2026)
      if (ano === 2026 && mes === 4) return;
      
      if (mes === 0) {
        setMes(11);
        setAno(ano - 1);
      } else {
        setMes(mes - 1);
      }
    }
  };

  // Generate days in month
  const obterDiasNoMes = () => {
    const primeiroDia = new Date(ano, mes, 1).getDay();
    const totalDias = new Date(ano, mes + 1, 0).getDate();
    
    const dias = [];
    // Empty cells for days before the 1st
    for (let i = 0; i < primeiroDia; i++) {
      dias.push({ vazio: true });
    }
    // Days of the month
    for (let dia = 1; dia <= totalDias; dia++) {
      const dataObj = new Date(ano, mes, dia);
      const diaSemana = dataObj.getDay();
      
      // Disable past days and Sundays (Sunday = 0)
      const isPassado = dataObj < new Date(2026, 4, 28);
      const isDomingo = diaSemana === 0;
      const desabilitado = isPassado || isDomingo;

      dias.push({
        dia,
        dataObj,
        desabilitado
      });
    }
    return dias;
  };

  const dias = obterDiasNoMes();

  const handleSelectDia = (day) => {
    if (day.desabilitado) return;
    setDataSelecionada(day.dataObj);
    setHoraSelecionada(null); // Reset selected time when date changes
  };

  const listHorarios = [
    '09:00', '10:00', '11:00', '13:00',
    '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const handleProximo = () => {
    if (passo === 1) {
      setPasso(2);
    } else if (passo === 2) {
      if (dataSelecionada && horaSelecionada) {
        setPasso(3);
      } else {
        alert("Por favor, selecione uma data e um horário.");
      }
    } else if (passo === 3) {
      if (nome && whatsapp && email) {
        setPasso(4);
      } else {
        alert("Por favor, preencha todos os seus dados.");
      }
    }
  };

  const handleVoltar = () => {
    if (passo > 1) setPasso(passo - 1);
  };

  const handleReset = () => {
    setPasso(1);
    setServico('Manicure');
    setProfissional('Qualquer profissional');
    setObservacoes('');
    setDataSelecionada(null);
    setHoraSelecionada(null);
    setNome('');
    setWhatsapp('');
    setEmail('');
    onClose();
  };

  const formatarData = (data) => {
    if (!data) return '';
    return data.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <button className={styles.closeBtn} onClick={handleReset} aria-label="Fechar modal">
          <X size={24} />
        </button>

        <div className={styles.modalBody}>
          
          {passo < 4 && (
            <div className={styles.tituloSecao}>
              <h2>Escolha o melhor <span>horário para você</span></h2>
              <p>Preencha os dados abaixo e garanta seu horário.</p>
            </div>
          )}

          {/* Progress Indicator Bar */}
          {passo < 4 && (
            <div className={styles.passosBar}>
              <div className={`${styles.passoItem} ${passo === 1 ? styles.passoItemAtivo : ''} ${passo > 1 ? styles.passoItemConcluido : ''}`}>
                <div className={styles.passoCirculo}>
                  {passo > 1 ? <Check size={14} /> : 1}
                </div>
                <span className={styles.passoLabel}>SERVIÇO</span>
              </div>
              
              <div className={`${styles.passoItem} ${passo === 2 ? styles.passoItemAtivo : ''} ${passo > 2 ? styles.passoItemConcluido : ''}`}>
                <div className={styles.passoCirculo}>
                  {passo > 2 ? <Check size={14} /> : 2}
                </div>
                <span className={styles.passoLabel}>DATA E HORA</span>
              </div>
              
              <div className={`${styles.passoItem} ${passo === 3 ? styles.passoItemAtivo : ''}`}>
                <div className={styles.passoCirculo}>3</div>
                <span className={styles.passoLabel}>SEUS DADOS</span>
              </div>
            </div>
          )}

          {/* STEP 1: SERVICE SELECTION */}
          {passo === 1 && (
            <div className={styles.stepContainer}>
              <div className={styles.formGroup}>
                <label htmlFor="servico">Escolha o serviço</label>
                <select 
                  id="servico" 
                  value={servico} 
                  onChange={(e) => setServico(e.target.value)}
                >
                  <option value="Manicure">Manicure (R$ 40,00)</option>
                  <option value="Esmaltação em Gel">Esmaltação em Gel (R$ 70,00)</option>
                  <option value="Nail Art">Nail Art (A partir de R$ 70,00)</option>
                  <option value="Alongamento de Unhas">Alongamento de Unhas (A partir de R$ 120,00)</option>
                  <option value="Manutenção">Manutenção (A partir de R$ 80,00)</option>
                  <option value="Spa das Mãos">Spa das Mãos (R$ 60,00)</option>
                  <option value="Blindagem">Blindagem (R$ 70,00)</option>
                  <option value="Remoção de Gel">Remoção de Gel (R$ 60,00)</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="profissional">Profissional (opcional)</label>
                <select 
                  id="profissional" 
                  value={profissional} 
                  onChange={(e) => setProfissional(e.target.value)}
                >
                  <option value="Qualquer profissional">Qual profissional você prefere?</option>
                  <option value="Qualquer profissional">Qualquer profissional</option>
                  <option value="Aline">Aline</option>
                  <option value="Gleice">Gleice</option>
                </select>
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="observacoes">Observações (opcional)</label>
                <textarea 
                  id="observacoes" 
                  rows="4" 
                  placeholder="Alguma observação sobre o serviço?"
                  value={observacoes}
                  onChange={(e) => setObservacoes(e.target.value)}
                ></textarea>
              </div>

              <div className={styles.botoesContainer}>
                <button className={styles.btnProximo} onClick={handleProximo}>PRÓXIMO</button>
              </div>
            </div>
          )}

          {/* STEP 2: DATE & TIME */}
          {passo === 2 && (
            <div className={styles.stepContainer}>
              <div className={styles.dateTimeContainer}>
                <div className={styles.calendarioBox}>
                  <div className={styles.calendarioHeader}>
                    <button onClick={() => mudarMes('anterior')} disabled={ano === 2026 && mes === 4} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#c0607a' }}>
                      <ArrowLeft size={18} />
                    </button>
                    <span>{nomesMeses[mes]} {ano}</span>
                    <button onClick={() => mudarMes('proximo')} style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#c0607a' }}>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                  <div className={styles.calendarioGrid}>
                    <span className={styles.diaSemana}>D</span>
                    <span className={styles.diaSemana}>S</span>
                    <span className={styles.diaSemana}>T</span>
                    <span className={styles.diaSemana}>Q</span>
                    <span className={styles.diaSemana}>Q</span>
                    <span className={styles.diaSemana}>S</span>
                    <span className={styles.diaSemana}>S</span>
                    
                    {dias.map((d, index) => {
                      if (d.vazio) {
                        return <div key={`vazio-${index}`} className={styles.diaVazio}></div>;
                      }
                      
                      const isSelected = dataSelecionada && 
                        dataSelecionada.getDate() === d.dia && 
                        dataSelecionada.getMonth() === mes && 
                        dataSelecionada.getFullYear() === ano;

                      return (
                        <button
                          key={`dia-${d.dia}`}
                          className={`${styles.diaBotao} ${isSelected ? styles.diaSelecionado : ''}`}
                          disabled={d.desabilitado}
                          onClick={() => handleSelectDia(d)}
                        >
                          {d.dia}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className={styles.horariosBox}>
                  <h3 style={{ fontSize: '1rem', color: '#555', margin: '0 0 1rem 0' }}>Horários Disponíveis</h3>
                  {dataSelecionada ? (
                    <div className={styles.horariosGrid}>
                      {listHorarios.map(h => {
                        const isSelected = horaSelecionada === h;
                        return (
                          <button
                            key={h}
                            className={`${styles.horarioBotao} ${isSelected ? styles.horarioSelecionado : ''}`}
                            onClick={() => setHoraSelecionada(h)}
                          >
                            {h}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.9rem', color: '#aaa', fontStyle: 'italic' }}>Selecione um dia no calendário para ver os horários.</p>
                  )}
                </div>
              </div>

              <div className={styles.botoesContainer}>
                <button className={styles.btnVoltar} onClick={handleVoltar}>VOLTAR</button>
                <button className={styles.btnProximo} onClick={handleProximo}>PRÓXIMO</button>
              </div>
            </div>
          )}

          {/* STEP 3: CONTACT FORM */}
          {passo === 3 && (
            <div className={styles.stepContainer}>
              <div className={styles.formGroup}>
                <label htmlFor="nome">Nome Completo</label>
                <input 
                  type="text" 
                  id="nome" 
                  placeholder="Nome completo"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="whatsapp">WhatsApp</label>
                <input 
                  type="tel" 
                  id="whatsapp" 
                  placeholder="(11) 99999-9999"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email">E-mail</label>
                <input 
                  type="email" 
                  id="email" 
                  placeholder="E-mail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className={styles.botoesContainer}>
                <button className={styles.btnVoltar} onClick={handleVoltar}>VOLTAR</button>
                <button className={`${styles.btnProximo} ${styles.btnConfirmar}`} onClick={handleProximo}>CONFIRMAR AGENDAMENTO</button>
              </div>
            </div>
          )}

          {/* STEP 4: CONFIRMATION SUCCESS */}
          {passo === 4 && (
            <div className={styles.confirmacaoContainer}>
              <div className={styles.iconeSucesso}>
                <Check size={48} />
              </div>
              <h2 className={styles.tituloObrigado}>OBRIGADA!</h2>
              <h3 className={styles.subtituloObrigado}>Horário Agendado!</h3>
              <p className={styles.textoObrigado}>
                Seu agendamento para <strong>{servico}</strong> com <strong>{profissional}</strong> no dia <strong>{formatarData(dataSelecionada)}</strong> às <strong>{horaSelecionada}</strong> foi registrado. 
                Em breve enviaremos uma confirmação para o WhatsApp <strong>{whatsapp}</strong>.
              </p>
              <button className={styles.btnConcluir} onClick={handleReset}>VOLTAR PARA O INÍCIO</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Agendar;