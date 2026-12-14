import { useEffect, useState } from 'react';
import './App.css';

const WHATSAPP_NUMBER = '5511983410327'; // Substitua pelo WhatsApp do Gerson (DDI + DDD + Número)
const LIMITE_INICIAL_GALERIA = 6;

const OBJETIVOS = [
  {
    id: 'parceria-pet',
    rotulo: 'Parceria Pet (B2B)',
    descricao: 'Para pet shops, criadores, casas de ração, adestradores e veterinários.',
    cta: 'Solicitar Parceria Pet',
    mensagem:
      'Olá Gerson! Vi a proposta ART VIDA no site e gostaria de conversar sobre parceria comercial para o meu negócio no setor pet.',
  },
  {
    id: 'encomenda-pet',
    rotulo: 'Desenho Realista de Pet',
    descricao: 'Retrato em papel ou quadro sob medida a partir da foto do seu pet.',
    cta: 'Orçar Retrato de Pet',
    mensagem:
      'Olá Gerson! Gostaria de fazer um orçamento de desenho realista de pet no site ART VIDA.',
  },
  {
    id: 'retrato-pessoa',
    rotulo: 'Retrato de Pessoa',
    descricao: 'Homenagens, presentes especiais e retratos realistas individuais ou em família.',
    cta: 'Orçar Retrato de Pessoa',
    mensagem:
      'Olá Gerson! Gostaria de saber valores e prazos para um retrato realista de pessoa.',
  },
  {
    id: 'arte-urbana',
    rotulo: 'Arte Urbana & Grafite',
    descricao: 'Painéis, muros e fachadas com grafite para espaços comerciais e eventos.',
    cta: 'Orçar Arte Urbana',
    mensagem:
      'Olá Gerson! Tenho interesse em um projeto de arte urbana / grafite.',
  },
];

// Coloque suas imagens otimizadas em public/images/pets/, public/images/pessoas/ e public/images/grafite/
const OBRAS = [
  {
    id: 'pet-01',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Retrato Realista em Papel — Pet 01',
    tecnica: 'Desenho realista em papel',
    resumo: 'Valorização da expressão, olhar e personalidade do animal a partir de fotografia.',
    imagem: '/images/pets/pet-01.webp',
    placeholder: 'Foto Realismo Pet 01 (Papel)',
  },
  {
    id: 'pet-02',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Quadro Realista de Pet — Pet 02',
    tecnica: 'Obra finalizada em quadro',
    resumo: 'Ideal para exposição em pet shops, clínicas, casas de ração ou presente especial.',
    imagem: '/images/pets/pet-02.webp',
    placeholder: 'Foto Realismo Pet 02 (Quadro)',
  },
  {
    id: 'pet-03',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Estudo de Textura & Olhar — Pet 03',
    tecnica: 'Realismo detalhado',
    resumo: 'Capturando o vínculo de carinho e sintonia entre o pet e seu tutor.',
    imagem: '/images/pets/pet-03.webp',
    placeholder: 'Foto Realismo Pet 03',
  },
  {
    id: 'pet-04',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Retrato Sob Encomenda — Pet 04',
    tecnica: 'Papel / Quadro',
    resumo: 'Obra personalizada com alto nível de detalhe para tutores e parceiros.',
    imagem: '/images/pets/pet-04.webp',
    placeholder: 'Foto Realismo Pet 04',
  },
  {
    id: 'pet-05',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Retrato Sob Encomenda — Pet 05',
    tecnica: 'Papel / Quadro',
    resumo: 'Destaque para a identidade e o carisma do animal.',
    imagem: '/images/pets/pet-05.webp',
    placeholder: 'Foto Realismo Pet 05',
  },
  {
    id: 'pet-06',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Retrato Sob Encomenda — Pet 06',
    tecnica: 'Papel / Quadro',
    resumo: 'Perfeito para ações promocionais e homenagens no universo pet.',
    imagem: '/images/pets/pet-06.webp',
    placeholder: 'Foto Realismo Pet 06',
  },
  {
    id: 'pet-07',
    categoria: 'pets',
    categoriaLabel: 'Realismo de Pet',
    titulo: 'Retrato Sob Encomenda — Pet 07',
    tecnica: 'Papel / Quadro',
    resumo: 'Acabamento realista a partir de foto enviada pelo cliente ou parceiro.',
    imagem: '/images/pets/pet-07.webp',
    placeholder: 'Foto Realismo Pet 07',
  },
  {
    id: 'pessoa-01',
    categoria: 'pessoas',
    categoriaLabel: 'Retratos',
    titulo: 'Retrato Realista — Pessoa 01',
    tecnica: 'Desenho realista sob encomenda',
    resumo: 'Retrato individual para presentes marcantes e recordações especiais.',
    imagem: '/images/pessoas/pessoa-01.webp',
    placeholder: 'Foto Retrato Pessoa 01',
  },
  {
    id: 'pessoa-02',
    categoria: 'pessoas',
    categoriaLabel: 'Retratos',
    titulo: 'Retrato Realista — Pessoa 02',
    tecnica: 'Desenho realista em papel',
    resumo: 'Homenagens e composições feitas com atenção aos traços e expressões.',
    imagem: '/images/pessoas/pessoa-02.webp',
    placeholder: 'Foto Retrato Pessoa 02',
  },
  {
    id: 'grafite-01',
    categoria: 'grafite',
    categoriaLabel: 'Arte Urbana',
    titulo: 'Painel & Grafite — Muro 01',
    tecnica: 'Arte urbana / grafite',
    resumo: 'Intervenção artística para muros, fachadas e espaços comerciais.',
    imagem: '/images/grafite/grafite-01.webp',
    placeholder: 'Foto Arte Urbana / Grafite 01',
  },
  {
    id: 'grafite-02',
    categoria: 'grafite',
    categoriaLabel: 'Arte Urbana',
    titulo: 'Painel & Grafite — Muro 02',
    tecnica: 'Arte urbana / grafite',
    resumo: 'Projetos visuais sob medida para ambientes internos, lojas e eventos.',
    imagem: '/images/grafite/grafite-02.webp',
    placeholder: 'Foto Arte Urbana / Grafite 02',
  },
];

function buildWhatsAppLink(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

function ObraImagem({ obra, className = '', previewMode = false }) {
  const [erroImagem, setErroImagem] = useState(false);

  useEffect(() => {
    setErroImagem(false);
  }, [obra?.imagem]);

  if (!obra?.imagem || erroImagem) {
    return (
      <div className={previewMode ? 'modal-fallback' : 'thumb-fallback'}>
        <span>{obra?.placeholder}</span>
        {!previewMode && <small>Coloque a imagem em public{obra?.imagem}</small>}
      </div>
    );
  }

  return (
    <img
      src={obra.imagem}
      alt={obra.titulo}
      className={className}
      loading="lazy"
      onError={() => setErroImagem(true)}
    />
  );
}

export default function App() {
  const [objetivoAtivo, setObjetivoAtivo] = useState(OBJETIVOS[0]);
  const [filtroGaleria, setFiltroGaleria] = useState('todos');
  const [mostrarTodas, setMostrarTodas] = useState(false);
  const [obraSelecionada, setObraSelecionada] = useState(null);
  const [progressoRolagem, setProgressoRolagem] = useState(0);

  useEffect(() => {
    function atualizarProgresso() {
      const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
      if (alturaTotal <= 0) {
        setProgressoRolagem(0);
        return;
      }
      const percentual = Math.min(100, Math.max(0, (window.scrollY / alturaTotal) * 100));
      setProgressoRolagem(percentual);
    }

    window.addEventListener('scroll', atualizarProgresso, { passive: true });
    atualizarProgresso();
    return () => window.removeEventListener('scroll', atualizarProgresso);
  }, []);

  const obrasFiltradas =
    filtroGaleria === 'todos'
      ? OBRAS
      : OBRAS.filter((item) => item.categoria === filtroGaleria);

  const obrasVisiveis = mostrarTodas
    ? obrasFiltradas
    : obrasFiltradas.slice(0, LIMITE_INICIAL_GALERIA);

  const temMaisObras = obrasFiltradas.length > LIMITE_INICIAL_GALERIA;

  function selecionarFiltro(novoFiltro) {
    setFiltroGaleria(novoFiltro);
    setMostrarTodas(false);
  }

  function navegarObra(direcao) {
    if (!obraSelecionada || obrasFiltradas.length === 0) return;
    const indiceAtual = obrasFiltradas.findIndex((item) => item.id === obraSelecionada.id);
    if (indiceAtual === -1) return;
    const proximoIndice =
      (indiceAtual + direcao + obrasFiltradas.length) % obrasFiltradas.length;
    setObraSelecionada(obrasFiltradas[proximoIndice]);
  }

  useEffect(() => {
    if (!obraSelecionada) return;

    function lidarComTeclado(event) {
      if (event.key === 'Escape') {
        setObraSelecionada(null);
      } else if (event.key === 'ArrowRight') {
        navegarObra(1);
      } else if (event.key === 'ArrowLeft') {
        navegarObra(-1);
      }
    }

    window.addEventListener('keydown', lidarComTeclado);
    return () => window.removeEventListener('keydown', lidarComTeclado);
  });

  const obraDestaque = OBRAS[0];

  return (
    <div id="topo" className="page">
      {/* Barra de progresso no topo */}
      <div className="scroll-track" aria-hidden="true">
        <div className="scroll-bar" style={{ width: `${progressoRolagem}%` }} />
      </div>

      {/* Navegação */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#topo" className="brand">
            ART <span>VIDA</span>
          </a>
          <nav className="nav-links">
            <a href="#parcerias">Parcerias Pet</a>
            <a href="#galeria">Galeria</a>
            <a
              href="https://www.instagram.com/artvidagerson"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
            <a href="#contato" className="btn-nav">
              Falar com Gerson
            </a>
          </nav>
        </div>
      </header>

      {/* Hero: Carro-chefe ART VIDA */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">Desenho Realista de Pet</span>
            <h1>Arte e Valorização do Universo PET</h1>
            <p className="lead">
              Uma proposta de parceria com empresas e profissionais do segmento pet, utilizando o
              desenho realista para valorizar a imagem dos animais, a sua personalidade e o vínculo
              de carinho e sintonia com os seus tutores.
            </p>
            <p className="slogan">
              ART VIDA — A arte de valorizar quem faz parte da nossa vida!
            </p>

            {/* Seletor rápido interativo */}
            <div className="quick-box">
              <p className="quick-title">O que você busca hoje?</p>
              <div className="pills">
                {OBJETIVOS.map((obj) => (
                  <button
                    key={obj.id}
                    type="button"
                    onClick={() => setObjetivoAtivo(obj)}
                    className={`pill ${objetivoAtivo.id === obj.id ? 'pill-active' : ''}`}
                  >
                    {obj.rotulo}
                  </button>
                ))}
              </div>
              <p className="quick-desc">{objetivoAtivo.descricao}</p>
              <div className="hero-actions">
                <a
                  href={buildWhatsAppLink(objetivoAtivo.mensagem)}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  {objetivoAtivo.cta}
                </a>
                <a href="#galeria" className="btn btn-secondary">
                  Ver Galeria de Fotos
                </a>
              </div>
            </div>
          </div>

          <div className="hero-showcase">
            <button
              type="button"
              className="showcase-card"
              onClick={() => setObraSelecionada(obraDestaque)}
            >
              <div className="showcase-media">
                <ObraImagem obra={obraDestaque} className="showcase-img" />
              </div>
              <div className="showcase-caption">
                <span className="showcase-tag">Destaque Realismo Pet</span>
                <strong>{obraDestaque.titulo}</strong>
                <small>Clique para ampliar e navegar pela galeria</small>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Seção de Parcerias B2B */}
      <section id="parcerias" className="section section-warm">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Proposta de Parceria</span>
            <h2>Conexão Entre Animais, Tutores e Profissionais do Setor</h2>
            <p>
              Nosso objetivo é proporcionar uma experiência artística que celebre o amor pelos
              pets e fortaleça a relação com <strong>pet shops, criadores, casas de ração,
              adestradores e veterinários</strong>.
            </p>
          </div>

          <div className="cards-grid">
            <article className="card">
              <span className="card-step">01</span>
              <h3>Pet Shops & Casas de Ração</h3>
              <p>
                Exposição de obras realistas no ponto de venda, campanhas especiais e ações para
                encantar clientes e gerar encomendas personalizadas através da sua loja.
              </p>
            </article>
            <article className="card">
              <span className="card-step">02</span>
              <h3>Veterinários & Adestradores</h3>
              <p>
                Valorize a experiência dos tutores com presentes marcantes, homenagens e quadros
                que reforçam o cuidado e a confiança no seu atendimento.
              </p>
            </article>
            <article className="card">
              <span className="card-step">03</span>
              <h3>Criadores & Marcas Pet</h3>
              <p>
                Retratos realistas sob medida para destacar animais, entregas especiais e ações de
                fidelização com a cara da sua marca.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Galeria completa com filtros e "Ver mais" */}
      <section id="galeria" className="section">
        <div className="container">
          <div className="gallery-top">
            <div className="section-header compact">
              <span className="section-tag">Galeria</span>
              <h2>Obras, Retratos e Arte Urbana</h2>
              <p>
                Mostrando {obrasVisiveis.length} de {obrasFiltradas.length} trabalhos nesta
                visualização. Clique em qualquer foto para ampliar.
              </p>
            </div>

            <div className="pills" role="tablist" aria-label="Filtrar galeria">
              <button
                type="button"
                onClick={() => selecionarFiltro('todos')}
                className={`pill ${filtroGaleria === 'todos' ? 'pill-active' : ''}`}
              >
                Todos ({OBRAS.length})
              </button>
              <button
                type="button"
                onClick={() => selecionarFiltro('pets')}
                className={`pill ${filtroGaleria === 'pets' ? 'pill-active' : ''}`}
              >
                Realismo Pet
              </button>
              <button
                type="button"
                onClick={() => selecionarFiltro('pessoas')}
                className={`pill ${filtroGaleria === 'pessoas' ? 'pill-active' : ''}`}
              >
                Retratos de Pessoas
              </button>
              <button
                type="button"
                onClick={() => selecionarFiltro('grafite')}
                className={`pill ${filtroGaleria === 'grafite' ? 'pill-active' : ''}`}
              >
                Arte Urbana / Grafite
              </button>
            </div>
          </div>

          <div className="gallery-grid">
            {obrasVisiveis.map((obra) => (
              <button
                key={obra.id}
                type="button"
                className="work-card"
                onClick={() => setObraSelecionada(obra)}
              >
                <div className="work-thumb">
                  <ObraImagem obra={obra} className="work-img" />
                </div>
                <div className="work-body">
                  <span className="work-cat">{obra.categoriaLabel}</span>
                  <h3>{obra.titulo}</h3>
                  <p>{obra.tecnica}</p>
                </div>
              </button>
            ))}
          </div>

          {temMaisObras && (
            <div className="gallery-more">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setMostrarTodas((prev) => !prev)}
              >
                {mostrarTodas
                  ? 'Mostrar menos fotos'
                  : `Ver mais fotos (+${obrasFiltradas.length - LIMITE_INICIAL_GALERIA})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Rodapé / Contato */}
      <footer id="contato" className="footer">
        <div className="container footer-content">
          <div>
            <h3>ART VIDA — Gerson</h3>
            <p>A arte de valorizar quem faz parte da nossa vida!</p>
          </div>
          <div className="footer-links">
            <a
              href={buildWhatsAppLink(objetivoAtivo.mensagem)}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              Chamar no WhatsApp
            </a>
            <a
              href="https://www.instagram.com/artvidagerson"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary"
            >
              Instagram @artvidagerson
            </a>
            <a href="#topo" className="btn btn-ghost">
              Voltar ao topo ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Botão flutuante do WhatsApp (escondido quando o modal está aberto) */}
      {!obraSelecionada && (
        <a
          href={buildWhatsAppLink(objetivoAtivo.mensagem)}
          target="_blank"
          rel="noreferrer"
          className="float-wa"
          aria-label="Chamar no WhatsApp"
          title="Chamar no WhatsApp"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.77 14.02c-.24.68-1.42 1.3-1.95 1.36-.5.05-1.13.08-1.82-.14-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.98-4.4-.15-.2-1.19-1.58-1.19-3.02 0-1.44.75-2.15 1.02-2.44.27-.29.59-.37.79-.37.2 0 .4 0 .57.01.18.01.43-.07.67.51.24.59.83 2.03.9 2.18.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.18 1.38 2.49 1.53.31.15.49.13.67-.08.18-.2.77-.9.98-1.21.2-.31.41-.26.69-.15.28.1 1.78.84 2.08.99.31.15.51.23.59.36.08.13.08.76-.16 1.44z" />
          </svg>
          <span>WhatsApp</span>
        </a>
      )}

      {/* Modal de visualização da obra com Anterior / Próxima */}
      {obraSelecionada && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={obraSelecionada.titulo}
          onClick={() => setObraSelecionada(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <span className="work-cat">{obraSelecionada.categoriaLabel}</span>
              <button
                type="button"
                className="modal-close"
                onClick={() => setObraSelecionada(null)}
                aria-label="Fechar janela"
              >
                ✕
              </button>
            </div>

            <div className="modal-preview">
              <ObraImagem obra={obraSelecionada} className="modal-img" previewMode />
            </div>

            <h3>{obraSelecionada.titulo}</h3>
            <p className="modal-tech">{obraSelecionada.tecnica}</p>
            <p className="modal-desc">{obraSelecionada.resumo}</p>

            <div className="modal-nav">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navegarObra(-1)}
              >
                ← Anterior
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navegarObra(1)}
              >
                Próxima →
              </button>
            </div>

            <div className="modal-actions">
              <a
                href={buildWhatsAppLink(
                  `Olá Gerson! Vi "${obraSelecionada.titulo}" na galeria ART VIDA e gostaria de saber mais.`
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Solicitar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}