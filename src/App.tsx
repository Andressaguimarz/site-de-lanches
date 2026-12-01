import { FormEvent, useState } from "react";

type IconProps = {
  name: "arrow" | "bag" | "clock" | "heart" | "map" | "menu" | "phone";
  className?: string;
};

const snacks = [
  {
    name: "X-Bacon da Casa",
    description: "Pão brioche, carne 160g, bacon crocante, queijo e molho especial.",
    price: 29.9,
    tag: "Mais pedido",
    emoji: "🍔",
  },
  {
    name: "Coxinha Cremosa",
    description: "Massa leve, frango temperado e um coração de requeijão.",
    price: 9.5,
    tag: "Clássico",
    emoji: "🍗",
  },
  {
    name: "Pastel Crocante",
    description: "Pastel sequinho com recheio generoso de carne e queijo.",
    price: 12.9,
    tag: "Feito na hora",
    emoji: "🥟",
  },
  {
    name: "Batata Rústica",
    description: "Batatas douradas, páprica defumada e maionese de ervas.",
    price: 18.9,
    tag: "Para dividir",
    emoji: "🍟",
  },
];

const sweets = [
  {
    name: "Brownie do Chef",
    detail: "Chocolate 70% e calda quente",
    price: "R$ 14,90",
    emoji: "🍫",
  },
  {
    name: "Donut de Morango",
    detail: "Massa macia e cobertura artesanal",
    price: "R$ 11,90",
    emoji: "🍩",
  },
  {
    name: "Pudim Cremoso",
    detail: "Receita clássica com caramelo",
    price: "R$ 12,50",
    emoji: "🍮",
  },
];

const drinks = [
  { name: "Limonada da Casa", detail: "Limão, hortelã e gelo", price: "R$ 9,90" },
  { name: "Soda de Laranja", detail: "Laranja fresca e água com gás", price: "R$ 11,90" },
  { name: "Café Especial", detail: "Grãos selecionados, coado na hora", price: "R$ 7,50" },
];

function Icon({ name, className = "" }: IconProps) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    bag: (
      <>
        <path d="M6 8h12l-1 12H7L6 8Z" />
        <path d="M9 9V6a3 3 0 0 1 6 0v3" />
      </>
    ),
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    heart: (
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5a5.5 5.5 0 0 0 1-8.9Z" />
    ),
    map: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    menu: (
      <>
        <path d="M4 7h16M4 12h16M4 17h16" />
      </>
    ),
    phone: (
      <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
    ),
  };
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export default function App() {
  const [cart, setCart] = useState(0);
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const filters = ["Todos", "Lanches", "Salgados", "Porções"];

  const submitContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <div className="site-shell">
      <header className="header">
        <a className="brand" href="#inicio" aria-label="Morde Mais - início">
          <span className="brand-mark">M</span>
          <span>
            Morde<span>+</span>
          </span>
        </a>
        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
        >
          <Icon name="menu" />
        </button>
        <nav className={menuOpen ? "nav open" : "nav"} aria-label="Navegação principal">
          <a href="#salgados" onClick={() => setMenuOpen(false)}>
            Salgados
          </a>
          <a href="#doces" onClick={() => setMenuOpen(false)}>
            Doces
          </a>
          <a href="#bebidas" onClick={() => setMenuOpen(false)}>
            Bebidas
          </a>
          <a href="#contato" onClick={() => setMenuOpen(false)}>
            Contato
          </a>
        </nav>
        <button className="cart" aria-label={`Sacola com ${cart} itens`}>
          <Icon name="bag" />
          <span>Sacola</span>
          <b>{cart}</b>
        </button>
      </header>

      <main>
        <section className="hero" id="inicio">
          <img src="/images/mesa-sabores.png" alt="Mesa com hambúrguer, salgados e bebida" />
          <div className="hero-shade" />
          <div className="hero-content">
            <p className="eyebrow">Feito na hora, do nosso jeito</p>
            <h1>
              Seu momento
              <br />
              pede mais <em>sabor.</em>
            </h1>
            <p className="hero-copy">
              Lanches honestos, ingredientes frescos e aquele capricho que transforma qualquer
              pausa.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#salgados">
                Ver cardápio <Icon name="arrow" />
              </a>
              <span>
                <Icon name="clock" /> Seg–Sáb, 11h às 23h
              </span>
            </div>
          </div>
        </section>

        <section className="section snacks-section" id="salgados">
          <div className="section-heading">
            <div>
              <p className="eyebrow dark">Favoritos da casa</p>
              <h2>Salgados de verdade</h2>
            </div>
            <div className="filters" aria-label="Filtrar cardápio">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={activeFilter === filter ? "active" : ""}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>
          <div className="snack-grid">
            {snacks.map((snack, index) => (
              <article className="snack-card" key={snack.name}>
                <div className={`snack-visual visual-${index + 1}`}>
                  <span>{snack.emoji}</span>
                  <b>{snack.tag}</b>
                </div>
                <div className="snack-info">
                  <div>
                    <h3>{snack.name}</h3>
                    <p>{snack.description}</p>
                  </div>
                  <div className="price-row">
                    <strong>
                      {snack.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}
                    </strong>
                    <button
                      onClick={() => setCart(cart + 1)}
                      aria-label={`Adicionar ${snack.name} à sacola`}
                    >
                      +
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="split-section section">
          <div className="sweets-panel" id="doces">
            <p className="eyebrow dark">Um final feliz</p>
            <h2>
              Deixe espaço
              <br />
              para o doce.
            </h2>
            <div className="item-list">
              {sweets.map((sweet) => (
                <article key={sweet.name}>
                  <span className="item-emoji">{sweet.emoji}</span>
                  <div>
                    <h3>{sweet.name}</h3>
                    <p>{sweet.detail}</p>
                  </div>
                  <strong>{sweet.price}</strong>
                </article>
              ))}
            </div>
          </div>
          <div className="drinks-panel" id="bebidas">
            <div className="bubble bubble-one" />
            <div className="bubble bubble-two" />
            <div className="drinks-content">
              <p className="eyebrow light">Para refrescar</p>
              <h2>
                Bebidas que
                <br />
                combinam com tudo.
              </h2>
              <div className="drink-list">
                {drinks.map((drink) => (
                  <article key={drink.name}>
                    <div>
                      <h3>{drink.name}</h3>
                      <p>{drink.detail}</p>
                    </div>
                    <strong>{drink.price}</strong>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section" id="contato">
          <div className="contact-copy">
            <p className="eyebrow dark">Fale com a gente</p>
            <h2>
              Bateu a fome?
              <br />A gente resolve.
            </h2>
            <p>
              Faça seu pedido, tire uma dúvida ou venha nos visitar. Nossa cozinha está sempre
              pronta para você.
            </p>
            <div className="contact-links">
              <a href="tel:+5511999991234">
                <Icon name="phone" />
                <span>
                  <small>Peça pelo telefone</small>(11) 99999-1234
                </span>
              </a>
              <a href="https://maps.google.com" target="_blank" rel="noreferrer">
                <Icon name="map" />
                <span>
                  <small>Venha nos encontrar</small>Rua do Sabor, 128 — Centro
                </span>
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submitContact}>
            <label>
              Seu nome
              <input name="name" placeholder="Como podemos chamar você?" required />
            </label>
            <label>
              Seu telefone
              <input name="phone" type="tel" placeholder="(00) 00000-0000" required />
            </label>
            <label>
              Mensagem
              <textarea name="message" placeholder="Conte pra gente..." rows={3} required />
            </label>
            <button className="primary-button" type="submit">
              {sent ? "Mensagem enviada!" : "Enviar mensagem"} <Icon name="arrow" />
            </button>
          </form>
        </section>
      </main>

      <footer>
        <a className="brand footer-brand" href="#inicio">
          <span className="brand-mark">M</span>
          <span>
            Morde<span>+</span>
          </span>
        </a>
        <p>Comida boa. Momento melhor.</p>
        <span>© 2025 Morde Mais</span>
      </footer>
    </div>
  );
}
