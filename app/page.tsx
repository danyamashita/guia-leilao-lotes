import { ShareButton } from "./ShareButton";

type Lot = {
  number: string;
  id: string;
  title: string;
  description: string;
  current: string;
  ceiling: string;
  total: string;
  closes: string;
  image: string;
  verdict: string;
  tone: "best" | "good" | "careful";
};

const lots: Lot[] = [
  {
    number: "134",
    id: "96899",
    title: "Duas cadeiras industriais",
    description: "Estrutura metálica e ripas de madeira, vendidas com avarias.",
    current: "R$ 50",
    ceiling: "R$ 150",
    total: "R$ 157,50",
    closes: "10:43",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96899_01.jpg",
    verdict: "Melhor custo-benefício",
    tone: "best",
  },
  {
    number: "044",
    id: "96813",
    title: "Dois vasos decorativos",
    description: "Conjunto claro com um vaso alto; verificar trincas e lascas.",
    current: "R$ 50",
    ceiling: "R$ 130",
    total: "R$ 136,50",
    closes: "10:14",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96813_01.jpg",
    verdict: "Ótima oportunidade",
    tone: "best",
  },
  {
    number: "217",
    id: "96977",
    title: "Quadro abstrato horizontal",
    description: "Arte abstrata em preto e branco, aproximadamente 73 × 103 cm, sem autoria informada.",
    current: "R$ 120",
    ceiling: "R$ 180",
    total: "R$ 189",
    closes: "11:10",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96977_01.jpg",
    verdict: "Bom até R$ 180",
    tone: "good",
  },
  {
    number: "255",
    id: "97014",
    title: "Quadro abstrato vertical",
    description: "Arte abstrata em preto e branco, aproximadamente 73 × 103 cm, sem autoria informada.",
    current: "R$ 100",
    ceiling: "R$ 180",
    total: "R$ 189",
    closes: "11:23",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/97014_01.jpg",
    verdict: "Boa peça decorativa",
    tone: "good",
  },
  {
    number: "112",
    id: "96880",
    title: "Duas cadeiras com palhinha",
    description: "Madeira, encosto em palhinha e assento marrom; conferir firmeza e cupim.",
    current: "R$ 200",
    ceiling: "R$ 320",
    total: "R$ 336",
    closes: "10:36",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96880_01.jpg",
    verdict: "Boa compra se estiverem firmes",
    tone: "good",
  },
  {
    number: "074",
    id: "96843",
    title: "Luminária de mesa preta",
    description: "Modelo decorativo com detalhe tipo couro; funcionamento não garantido.",
    current: "R$ 80",
    ceiling: "R$ 160",
    total: "R$ 168",
    closes: "10:24",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96843_01.jpg",
    verdict: "Boa se estiver funcionando",
    tone: "good",
  },
  {
    number: "013",
    id: "96782",
    title: "Balde de gelo e duas travessas",
    description: "Balde de inox e duas travessas de madeira com sinais de uso.",
    current: "R$ 30",
    ceiling: "R$ 70",
    total: "R$ 73,50",
    closes: "10:04",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96782_01.jpg",
    verdict: "Boa compra até o teto",
    tone: "good",
  },
  {
    number: "054",
    id: "96823",
    title: "Porta-velas e suporte de garrafa",
    description: "Três peças decorativas em metal preto, conforme a foto do lote.",
    current: "R$ 30",
    ceiling: "R$ 90",
    total: "R$ 94,50",
    closes: "10:17",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96823_01.jpg",
    verdict: "Boa compra decorativa",
    tone: "good",
  },
  {
    number: "018",
    id: "96787",
    title: "Balde, centro e descansos",
    description: "Balde de gelo, centro de mesa e descansos de panela com avarias.",
    current: "R$ 60",
    ceiling: "R$ 80",
    total: "R$ 84",
    closes: "10:05",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96787_01.jpg",
    verdict: "Pouca margem restante",
    tone: "careful",
  },
  {
    number: "061",
    id: "96830",
    title: "Cinco porta-retratos",
    description: "Tamanhos e acabamentos variados; o anúncio informa avarias.",
    current: "R$ 40",
    ceiling: "R$ 60",
    total: "R$ 63",
    closes: "10:20",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96830_01.jpg",
    verdict: "Somente mais um incremento",
    tone: "careful",
  },
  {
    number: "082",
    id: "96851",
    title: "Três luminárias de parede",
    description: "Peças douradas com globos, anunciadas como incompletas e avariadas.",
    current: "R$ 30 · sem lance",
    ceiling: "R$ 70",
    total: "R$ 73,50",
    closes: "10:27",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96851_01.jpg",
    verdict: "Só vale com reparo simples",
    tone: "careful",
  },
  {
    number: "097",
    id: "96866",
    title: "Dois pendentes de fibra natural",
    description: "Pendentes grandes, anunciados como incompletos; instalação por conta do comprador.",
    current: "R$ 180 · sem lance",
    ceiling: "R$ 220",
    total: "R$ 231",
    closes: "10:32",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96866_01.jpg",
    verdict: "Vale no mínimo ou pouco acima",
    tone: "careful",
  },
  {
    number: "122",
    id: "96888",
    title: "Uma cadeira com palhinha",
    description: "Modelo correspondente ao lote 112; faz mais sentido para completar o conjunto.",
    current: "R$ 100",
    ceiling: "R$ 140",
    total: "R$ 147",
    closes: "10:39",
    image: "https://www.lancetotal.com.br/sishp/leilao/1147/fotos/96888_01.jpg",
    verdict: "Melhor junto com o lote 112",
    tone: "careful",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-inner">
          <div className="eyebrow">Leilão Lance Total · 28/07/2026</div>
          <h1>Guia rápido para dar os lances sem pagar demais</h1>
          <p className="hero-copy">
            Comparativo dos 13 lotes selecionados, já com teto de lance e custo estimado após a comissão.
          </p>
          <div className="hero-actions">
            <ShareButton />
            <a className="secondary-button" href="#lotes">Ver todos os lotes ↓</a>
          </div>
          <div className="hero-note">
            <strong>Regra principal:</strong> não ultrapassar o teto, nem por um incremento.
          </div>
        </div>
      </section>

      <section className="summary" aria-label="Resumo das recomendações">
        <div>
          <span className="summary-label">Melhor negócio</span>
          <strong>Lote 134</strong>
          <small>2 cadeiras por até R$ 150</small>
        </div>
        <div>
          <span className="summary-label">Melhor decoração</span>
          <strong>Lote 044</strong>
          <small>2 vasos por até R$ 130</small>
        </div>
        <div>
          <span className="summary-label">Mais atenção</span>
          <strong>Elétrica e avarias</strong>
          <small>Testar antes de instalar</small>
        </div>
      </section>

      <section className="budget-bar" aria-label="Totais dos lances">
        <div>
          <span>Soma dos lances atuais</span>
          <strong>R$ 1.070,00</strong>
        </div>
        <div className="budget-highlight">
          <span>Soma dos tetos de lance</span>
          <strong>R$ 1.850,00</strong>
        </div>
        <div>
          <span>Máximo com comissão de 5%</span>
          <strong>R$ 1.942,50</strong>
        </div>
      </section>

      <section className="content" id="lotes">
        <div className="section-heading">
          <div>
            <span className="eyebrow dark">Comparativo completo</span>
            <h2>Lotes avaliados</h2>
          </div>
          <p>Preços consultados na manhã do leilão. Os lances podem mudar até o encerramento.</p>
        </div>

        <div className="lots-grid">
          {lots.map((lot) => (
            <article className={`lot-card ${lot.tone}`} key={lot.number}>
              <div className="image-wrap">
                <img src={lot.image} alt={`Foto do lote ${lot.number}: ${lot.title}`} loading="lazy" />
                <span className="lot-number">Lote {lot.number}</span>
                <span className={`verdict ${lot.tone}`}>{lot.verdict}</span>
              </div>
              <div className="card-body">
                <div className="title-row">
                  <h3>{lot.title}</h3>
                  <span className="close-time">encerra {lot.closes}</span>
                </div>
                <p className="description">{lot.description}</p>
                <div className="prices">
                  <div>
                    <span>Preço consultado</span>
                    <strong>{lot.current}</strong>
                  </div>
                  <div className="ceiling">
                    <span>Meu teto de lance</span>
                    <strong>{lot.ceiling}</strong>
                  </div>
                </div>
                <div className="total-row">
                  <span>Total no teto, com 5%</span>
                  <strong>{lot.total}</strong>
                </div>
                <a
                  className="lot-link"
                  href={`https://www.lancetotal.com.br/lote.php?idLote=${lot.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Abrir lote e conferir o lance <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="conditions">
        <div>
          <span className="eyebrow dark">Antes de comprar</span>
          <h2>O que foi considerado</h2>
        </div>
        <ul>
          <li>Os tetos pressupõem compra para uso próprio e retirada conjunta.</li>
          <li>Foi considerada comissão de 5%; frete, embalagem e reparos não estão incluídos.</li>
          <li>Os bens são vendidos no estado, sem garantia e com possíveis avarias não descritas.</li>
          <li>Retirada somente em 03/08/2026, das 10h às 14h, em Santana/SP.</li>
          <li>Para revenda, reduza os tetos em aproximadamente 25%.</li>
        </ul>
        <a
          className="text-link"
          href="https://www.lancetotal.com.br/sishp/arquivoAnexo/10095.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir edital e condições do leilão ↗
        </a>
      </section>

      <footer>
        <p>Análise independente para apoiar a decisão de compra. Confirme o valor atual antes de ofertar.</p>
      </footer>
    </main>
  );
}
