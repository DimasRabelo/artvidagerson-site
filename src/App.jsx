import './App.css';

const WHATSAPP_NUMBER = '5511999999999'; // Substitua pelo WhatsApp do Gerson (DDI + DDD + Número)

function buildWhatsAppLink(mensagem) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

export default function App() {
  return (
    <div className="page">
      {/* Navegação */}
      <header className="navbar">
        <div className="container nav-content">
          <a href="#topo" className="brand">
            ArtVida <span>Gerson</span>
          </a>
          <nav className="nav-links">
            <a href="#parcerias">Parcerias Pet</a>
            <a href="#pets">Realismo Pet</a>
            <a href="#pessoas">Retratos</a>
            <a href="#grafite">Arte Urbana</a>
            <a href="#contato" className="btn-nav">Contato</a>
          </nav>
        </div>
      </header>

      {/* Hero: Foco principal em Realismo de Pet e Parcerias */}
      <section id="topo" className="hero">
        <div className="container hero-grid">
          <div className="hero-text">
            <span className="badge">Foco Principal • Arte & Parcerias</span>
            <h1>Realismo de Pet em Papel e Quadro para Empresas e Apaixonados por Animais</h1>
            <p>
              Projetos exclusivos e parcerias comerciais com pet shops, clínicas veterinárias,
              creches e marcas do segmento pet que desejam encantar clientes, valorizar ambientes
              ou criar ações promocionais marcantes.
            </p>
            <div className="hero-actions">
              <a
                href={buildWhatsAppLink('Olá Gerson! Vi seu site e gostaria de conversar sobre parceria comercial no segmento pet.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Proposta de Parceria (B2B)
              </a>
              <a
                href={buildWhatsAppLink('Olá Gerson! Gostaria de fazer um orçamento para um retrato realista de pet.')}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                Encomendar Retrato Pet
              </a>
            </div>
          </div>
          <div className="hero-showcase">
            <div className="placeholder-card">
              <p>Destaque Principal: Obra Realista de Pet</p>
              <small>Adicione aqui a foto principal do trabalho em /public/images/</small>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 1: Parcerias B2B com Pet Shops e Empresas */}
      <section id="parcerias" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Para Empresas do Segmento</span>
            <h2>Parcerias com Pet Shops, Clínicas e Marcas Pet</h2>
            <p>
              Modelos flexíveis para gerar valor ao seu espaço e fidelizar tutores sem dor de cabeça.
            </p>
          </div>
          <div className="cards-grid">
            <div className="card">
              <h3>Exposição & Indicações</h3>
              <p>
                Quadros demonstrativos expostos no seu estabelecimento com condições especiais
                e comissionamento por encomendas fechadas através da loja.
              </p>
            </div>
            <div className="card">
              <h3>Presentes VIP & Sorteios</h3>
              <p>
                Retratos personalizados em papel ou quadro como brinde de alto impacto para
                campanhas sazonais, inaugurações e clientes recorrentes.
              </p>
            </div>
            <div className="card">
              <h3>Ambientação do Espaço</h3>
              <p>
                Obras exclusivas feitas sob medida para recepções, consultórios veterinários,
                banho e tosa ou hotéis pet.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: Galeria Realismo de Pet */}
      <section id="pets" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Especialidade</span>
            <h2>Realismo de Pet</h2>
            <p>Detalhes, expressão e textura capturados fielmente a partir de fotografias.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">Obra Pet 01 (Papel)</div>
            <div className="gallery-item">Obra Pet 02 (Quadro)</div>
            <div className="gallery-item">Obra Pet 03 (Detalhe)</div>
          </div>
        </div>
      </section>

      {/* Seção 3: Retratos de Pessoas */}
      <section id="pessoas" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Retratos</span>
            <h2>Realismo de Pessoas</h2>
            <p>Homenagens, presentes especiais e retratos individuais ou em família.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">Retrato Pessoa 01</div>
            <div className="gallery-item">Retrato Pessoa 02</div>
            <div className="gallery-item">Retrato Pessoa 03</div>
          </div>
        </div>
      </section>

      {/* Seção 4: Arte Urbana & Grafite */}
      <section id="grafite" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Muros & Painéis</span>
            <h2>Arte Urbana & Grafite</h2>
            <p>Intervenções artísticas para fachadas comerciais, espaços internos e eventos.</p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item">Grafite / Painel 01</div>
            <div className="gallery-item">Grafite / Painel 02</div>
            <div className="gallery-item">Grafite / Painel 03</div>
          </div>
        </div>
      </section>

      {/* Rodapé / Contato */}
      <footer id="contato" className="footer">
        <div className="container footer-content">
          <div>
            <h3>ArtVida Gerson</h3>
            <p>Realismo de Pet • Parcerias Comerciais • Retratos • Arte Urbana</p>
          </div>
          <div className="footer-links">
            <a
              href={buildWhatsAppLink('Olá Gerson! Vim pelo site ArtVida e quero conversar sobre um projeto.')}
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
              className="btn btn-outline"
            >
              Instagram @artvidagerson
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}