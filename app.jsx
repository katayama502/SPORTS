/* global React, ReactDOM */

const { useState, useEffect, useRef, useMemo } = React;

/* ============================================
   Icons (inline SVG, monoline)
   ============================================ */
const IconPump = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="32" cy="38" r="18" />
    <rect x="26" y="14" width="12" height="10" rx="2" />
    <circle cx="32" cy="38" r="6" />
    <path d="M28 14V8h8v6" />
    <path d="M14 38h4M46 38h4" />
  </svg>
);
const IconHex = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M32 6L52 18V42L32 54L12 42V18L32 6Z" />
    <path d="M32 22L42 28V40L32 46L22 40V28L32 22Z" />
    <path d="M32 30L36 32.5V37.5L32 40L28 37.5V32.5L32 30Z" />
    <path d="M32 6V22M52 18L42 28M52 42L42 40M32 54V46M12 42L22 40M12 18L22 28" strokeOpacity="0.4" />
  </svg>
);
const IconDynamic = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M14 14L42 14L20 32L50 32L20 50" strokeLinejoin="round" strokeLinecap="round" />
  </svg>
);
const IconGrip = () => (
  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.4">
    <circle cx="32" cy="32" r="22" />
    <circle cx="32" cy="32" r="14" />
    <circle cx="32" cy="32" r="6" />
    <path d="M32 10v44M10 32h44M16.5 16.5l31 31M47.5 16.5l-31 31" strokeOpacity="0.7" />
  </svg>
);

const IconArrow = ({ rot = 0 }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" style={{ transform: `rotate(${rot}deg)` }}>
    <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SVGStreaks = () => (
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="streakR" x1="0" x2="1">
        <stop offset="0" stopColor="#e8202a" stopOpacity="0" />
        <stop offset="0.5" stopColor="#e8202a" stopOpacity="0.9" />
        <stop offset="1" stopColor="#e8202a" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="streakB" x1="0" x2="1">
        <stop offset="0" stopColor="#1f3fbf" stopOpacity="0" />
        <stop offset="0.5" stopColor="#1f3fbf" stopOpacity="0.9" />
        <stop offset="1" stopColor="#1f3fbf" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g transform="rotate(-15 800 450)">
      <rect x="100" y="200" width="1400" height="6" fill="url(#streakR)" />
      <rect x="200" y="240" width="1200" height="2" fill="url(#streakR)" opacity="0.6" />
      <rect x="-50" y="640" width="1500" height="4" fill="url(#streakB)" />
      <rect x="100" y="680" width="1300" height="2" fill="url(#streakB)" opacity="0.6" />
      <rect x="300" y="120" width="900" height="3" fill="url(#streakB)" opacity="0.5" />
    </g>
  </svg>
);

const SVGTechStreak = () => (
  <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="ts1" x1="0" x2="1">
        <stop offset="0" stopColor="#1f3fbf" stopOpacity="0" />
        <stop offset="0.5" stopColor="#1f3fbf" stopOpacity="0.5" />
        <stop offset="1" stopColor="#1f3fbf" stopOpacity="0" />
      </linearGradient>
    </defs>
    <g transform="rotate(8 800 450)">
      <rect x="-200" y="100" width="2000" height="1" fill="url(#ts1)" />
      <rect x="-200" y="300" width="2000" height="2" fill="url(#ts1)" />
      <rect x="-200" y="500" width="2000" height="1" fill="url(#ts1)" />
      <rect x="-200" y="720" width="2000" height="3" fill="url(#ts1)" />
    </g>
  </svg>
);

/* ============================================
   Scroll reveal hook
   ============================================ */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/* ============================================
   Nav
   ============================================ */
const NAV_LINKS = [
  ["#concept", "CONCEPT"],
  ["#tech", "TECH"],
  ["#colorways", "COLORWAYS"],
  ["#voice", "VOICE"],
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-open', open);
    return () => document.body.classList.remove('menu-open');
  }, [open]);
  return (
    <>
      <nav className={`nav${scrolled ? ' scrolled' : ''}`}>
        <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
          <span className="nav__brand-mark"><span>PF</span></span>
          <span className="nav__brand-name">PUMP FURY ZONE</span>
        </a>
        <div className="nav__links">
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </div>
        <div className="nav__right">
          <a className="nav__cta" href="#order">
            予約する <IconArrow />
          </a>
          <button
            className={`nav__burger${open ? ' open' : ''}`}
            aria-label="メニュー"
            aria-expanded={open}
            onClick={() => setOpen(v => !v)}
          >
            <span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobnav${open ? ' open' : ''}`}>
        {NAV_LINKS.map(([href, label], i) => (
          <a
            key={href}
            href={href}
            style={{ transitionDelay: open ? `${0.08 + i * 0.05}s` : '0s' }}
            onClick={() => setOpen(false)}
          >{label}</a>
        ))}
        <a
          className="mobnav__cta"
          href="#order"
          style={{ transitionDelay: open ? '0.32s' : '0s' }}
          onClick={() => setOpen(false)}
        >予約する <IconArrow /></a>
      </div>
    </>
  );
}

/* ============================================
   Hero
   ============================================ */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__video">
        <video src="assets/hero-video.mp4" autoPlay muted loop playsInline poster="assets/kv-01.png" aria-hidden="true" />
      </div>
      <div className="hero__overlay" />
      <div className="hero__streaks"><SVGStreaks /></div>

      <div className="hero__content">
        <div className="hero__eyebrow">
          <span className="dot" />
          <span>NEW DROP / 2026.07.07</span>
        </div>

        <h1 className="hero__title">
          <span className="row"><span>速さが、</span></span>
          <span className="row"><span><span className="accent">武器</span>になる。</span></span>
        </h1>

        <div className="hero__sub">
          <div className="hero__tagline">
            <strong>鋭さを履く。勝利を掴む。</strong>
            ポンプでフィットを操れ。唯一無二のスタイルで、フィールドを支配しろ。0.1秒の差を生むテクノロジーが、あなたの足元を再定義する。
          </div>
          <div className="hero__product-name">
            PUMP FURY <span className="zone">ZONE</span>
          </div>
        </div>

        <div className="hero__bottom">
          <div className="hero__scroll">
            <span>SCROLL</span>
            <span className="line" />
          </div>
          <div className="hero__meta">
            <div>STARTING AT</div>
            <div className="price"><span className="currency">¥</span>22,000</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Marquee
   ============================================ */
function Marquee() {
  const items = [
    "BE UNIQUE", "BE UNSTOPPABLE", "MOVE DIFFERENT", "WIN EVERYTHING",
    "個性が武器になる", "PUMP FURY ZONE"
  ];
  const Star = () => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2l2.4 7.4H22l-6.2 4.5 2.4 7.4L12 16.8 5.8 21.3l2.4-7.4L2 9.4h7.6L12 2z" />
    </svg>
  );
  return (
    <div className="marquee">
      <div className="marquee__track">
        <span>
          {items.map((t, i) => (
            <React.Fragment key={i}>
              {t}
              <Star />
            </React.Fragment>
          ))}
        </span>
        <span aria-hidden="true">
          {items.map((t, i) => (
            <React.Fragment key={i}>
              {t}
              <Star />
            </React.Fragment>
          ))}
        </span>
      </div>
    </div>
  );
}

/* ============================================
   Concept
   ============================================ */
function Concept() {
  return (
    <section className="concept reveal" id="concept">
      <div className="concept__bg" />
      <div className="concept__inner">
        <div className="concept__pre">CONCEPT — 01</div>
        <h2 className="concept__big">
          <span className="frag">個性</span>が、<br />
          <span className="frag swap">武器</span>になる。
        </h2>
        <div className="concept__body">
          <p>
            自分らしさは、強さだ。PUMP FURY ZONE は、フィット感を自分の手で操れる革新的なポンプテクノロジーと、衝撃を吸収するヘキサライト・クッションを搭載。コートに立つすべてのアスリートへ、唯一無二のパフォーマンスを届ける。
          </p>
          <p>
            走る。跳ぶ。止まる。次の一歩は、今までと違う。<br />
            あなたの個性が、最大の武器になる。
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Features
   ============================================ */
function Features() {
  const items = [
    {
      n: "01",
      icon: <IconPump />,
      name: "PUMP TECHNOLOGY",
      jp: "ポンプテクノロジー",
      desc: "ボタン一つでエアチャンバーを膨らませ、足を完全にロック。あらゆる足型にカスタムフィット。"
    },
    {
      n: "02",
      icon: <IconHex />,
      name: "HEXALITE CUSHIONING",
      jp: "ヘキサライト・クッショニング",
      desc: "六角形ハニカム構造が衝撃を分散し、軽量性とエネルギーリターンを両立。一日中、疲れ知らず。"
    },
    {
      n: "03",
      icon: <IconDynamic />,
      name: "DYNAMIC DESIGN",
      jp: "ダイナミックデザイン",
      desc: "流体的なシルエットが動きを加速。ストリートからコートまで、すべての瞬間を主役にする。"
    },
    {
      n: "04",
      icon: <IconGrip />,
      name: "SUPERIOR GRIP",
      jp: "スーペリアグリップ",
      desc: "マルチサーフェス対応のガムラバーアウトソール。雨上がりのアスファルトでも、確かな一歩を。"
    },
  ];
  return (
    <section className="section features" id="features">
      <div className="section__header reveal">
        <div>
          <div className="section__kicker">FEATURES — 02</div>
          <h2 className="section__title">テクノロジーが、<br/>すべてを変える。</h2>
        </div>
        <div className="section__num">04 / TECHNOLOGIES</div>
      </div>
      <div className="features__grid">
        {items.map((f, i) => (
          <div className="feature reveal" data-delay={i} key={f.n}>
            <span className="feature__bar" />
            <div className="feature__num">{f.n}</div>
            <div className="feature__icon">{f.icon}</div>
            <div className="feature__name">{f.name}</div>
            <div className="feature__name-jp">{f.jp}</div>
            <div className="feature__desc">{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ============================================
   Showcase
   ============================================ */
function Showcase() {
  return (
    <section className="showcase" id="tech">
      <div className="showcase__row">
        <div className="showcase__media reveal">
          <img src="assets/kv-01.png" alt="PUMP FURY ZONE — speed" loading="lazy" decoding="async" />
        </div>
        <div className="showcase__text reveal" data-delay="1">
          <div className="showcase__chip">DETAIL — 01</div>
          <h3 className="showcase__heading">
            鋭さを履く。<br/><span className="hl">勝利</span>を掴む。
          </h3>
          <p className="showcase__body">
            シャープに切れ込むエッジ、ガムソールの圧倒的なグリップ。
            PUMP FURY ZONE は、コートの上であなたの直感をそのまま地面に伝える。
            ミリ秒単位の判断が、勝敗を分ける場面で。
          </p>
          <div className="showcase__specs">
            <div className="showcase__spec">
              <div className="k">WEIGHT</div>
              <div className="v">312g <span style={{color:'var(--ink-dim)', fontSize:13}}>/ 片足 (27.0cm)</span></div>
            </div>
            <div className="showcase__spec">
              <div className="k">DROP</div>
              <div className="v">8mm</div>
            </div>
            <div className="showcase__spec">
              <div className="k">OUTSOLE</div>
              <div className="v">Gum Rubber</div>
            </div>
            <div className="showcase__spec">
              <div className="k">CLOSURE</div>
              <div className="v">Pump + Strap</div>
            </div>
          </div>
        </div>
      </div>

      <div className="showcase__row reverse">
        <div className="showcase__media reveal">
          <img src="assets/kv-02.png" alt="PUMP FURY ZONE — unique" loading="lazy" decoding="async" />
        </div>
        <div className="showcase__text reveal" data-delay="1">
          <div className="showcase__chip">DETAIL — 02</div>
          <h3 className="showcase__heading">
            個性が、<br/><span className="hl">武器</span>になる。
          </h3>
          <p className="showcase__body">
            ホワイト × ネイビーをベースに、レッドのアクセントが視線を奪う。
            ストリートでもコートでも、あなたの存在を際立たせるデザイン。
            ブランドのアイコニックなシルエットを、現代のアスリートへ。
          </p>
          <div className="showcase__specs">
            <div className="showcase__spec">
              <div className="k">UPPER</div>
              <div className="v">Mesh + Synthetic</div>
            </div>
            <div className="showcase__spec">
              <div className="k">LINING</div>
              <div className="v">Breathable Mesh</div>
            </div>
            <div className="showcase__spec">
              <div className="k">MIDSOLE</div>
              <div className="v">HEXALITE Foam</div>
            </div>
            <div className="showcase__spec">
              <div className="k">USE</div>
              <div className="v">Court / Street</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Stats / Tech
   ============================================ */
function Stats() {
  return (
    <section className="tech">
      <div className="tech__streak"><SVGTechStreak /></div>
      <div className="tech__inner">
        <div className="section__header reveal" style={{ marginBottom: 24 }}>
          <div>
            <div className="section__kicker">PERFORMANCE — 03</div>
            <h2 className="section__title">数字で証明する、<br/>本物のスペック。</h2>
          </div>
          <div className="section__num">LAB TESTED</div>
        </div>

        <div className="tech__stats">
          <div className="stat reveal">
            <div className="stat__value">312<span className="unit">g</span></div>
            <div className="stat__label">PER SHOE</div>
            <div className="stat__desc">前モデル比 −18%の軽量化。長時間の試合でも足取りは軽い。</div>
          </div>
          <div className="stat reveal" data-delay="1">
            <div className="stat__value">0.3<span className="unit">s</span></div>
            <div className="stat__label">PUMP UP</div>
            <div className="stat__desc">わずか3回のプッシュで完璧なフィット感を実現。</div>
          </div>
          <div className="stat reveal" data-delay="2">
            <div className="stat__value">62<span className="unit">%</span></div>
            <div className="stat__label">SHOCK ABSORB</div>
            <div className="stat__desc">ヘキサライト構造により、着地衝撃を最大62%軽減。</div>
          </div>
          <div className="stat reveal" data-delay="3">
            <div className="stat__value">3.4<span className="unit">x</span></div>
            <div className="stat__label">GRIP INDEX</div>
            <div className="stat__desc">標準ラバー比3.4倍の摩擦係数。あらゆる路面で安定。</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Colorways
   ============================================ */
const COLORWAYS = [
  {
    id: "wht",
    name: "WHITE / RED / NAVY",
    jp: "ホワイト / レッド / ネイビー",
    swatch: "linear-gradient(135deg, #ffffff 0%, #ffffff 40%, #e8202a 40%, #e8202a 70%, #0a1b5e 70%)",
    img: "assets/kv-02.png",
    sku: "RBK-PFZ-001",
    desc: "アイコニックなトリコロール。ブランドのDNAを最も色濃く受け継ぐ、永遠のフラッグシップ。"
  },
  {
    id: "navy",
    name: "DEEP NAVY / RED",
    jp: "ディープネイビー / レッド",
    swatch: "linear-gradient(135deg, #0a1b5e 0%, #0a1b5e 60%, #e8202a 60%)",
    img: "assets/kv-01.png",
    sku: "RBK-PFZ-002",
    desc: "ダークなトーンに走る赤のアクセント。シックなコーディネートにも溶け込む大人仕様。"
  },
  {
    id: "blk",
    name: "TRIPLE BLACK",
    jp: "トリプルブラック",
    swatch: "linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)",
    img: "assets/kv-02.png",
    sku: "RBK-PFZ-003",
    desc: "ステルス仕様の漆黒。ガムソールのみがコントラストを生む、ミニマルな一足。"
  },
];

const SIZES = ["25.0", "25.5", "26.0", "26.5", "27.0", "27.5", "28.0", "28.5", "29.0"];

function Colorways() {
  const [idx, setIdx] = useState(0);
  const [size, setSize] = useState("27.0");
  const [swapping, setSwapping] = useState(false);
  const current = COLORWAYS[idx];

  const select = (i) => {
    if (i === idx) return;
    setSwapping(true);
    setTimeout(() => {
      setIdx(i);
      setSwapping(false);
    }, 280);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target instanceof Element && e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowRight') select((idx + 1) % COLORWAYS.length);
      if (e.key === 'ArrowLeft') select((idx - 1 + COLORWAYS.length) % COLORWAYS.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [idx]);

  return (
    <section className="colorways" id="colorways">
      <div className="section__header reveal" style={{ maxWidth: 1400, margin: '0 auto 64px' }}>
        <div>
          <div className="section__kicker">COLORWAYS — 04</div>
          <h2 className="section__title">あなたの色で、<br/>戦え。</h2>
        </div>
        <div className="section__num">3 / OPTIONS</div>
      </div>

      <div className="colorways__layout" style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div className="colorways__stage reveal">
          <span className="colorways__badge">COLORWAY {String(idx+1).padStart(2,'0')} / 03</span>
          <span className="colorways__sku">{current.sku}</span>
          <img
            className={`colorways__img${swapping ? ' swap' : ''}`}
            src={current.img}
            alt={current.name}
            key={current.id}
          />
          <span className="colorways__pager">USE ← / → TO BROWSE</span>
        </div>

        <div className="colorways__info reveal" data-delay="1">
          <div>
            <div className="colorways__name">
              {current.name.split(' / ').map((part, i, arr) => (
                <React.Fragment key={i}>
                  {i === 1 ? <span className="acc">{part}</span> : part}
                  {i < arr.length - 1 ? ' / ' : ''}
                </React.Fragment>
              ))}
            </div>
            <div style={{ marginTop: 8, fontSize: 14, color: 'var(--ink-mute)', letterSpacing: '0.04em' }}>
              {current.jp}
            </div>
          </div>
          <div className="colorways__desc">{current.desc}</div>

          <div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 12, letterSpacing: '0.2em', color: 'var(--ink-mute)', marginBottom: 14 }}>
              SELECT COLORWAY
            </div>
            <div className="colorways__swatches">
              {COLORWAYS.map((c, i) => (
                <button
                  key={c.id}
                  className={`swatch${i === idx ? ' active' : ''}`}
                  style={{ "--swatch": c.swatch }}
                  onClick={() => select(i)}
                  aria-label={c.name}
                />
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontFamily: 'var(--f-display)', fontSize: 12, letterSpacing: '0.2em', color: 'var(--ink-mute)', marginBottom: 14 }}>
              SIZE (CM)
            </div>
            <div className="colorways__sizes">
              {SIZES.map(s => {
                const oos = s === "25.0" || s === "29.0";
                return (
                  <button
                    key={s}
                    className={`size${s === size ? ' active' : ''}${oos ? ' oos' : ''}`}
                    disabled={oos}
                    aria-pressed={s === size}
                    onClick={() => setSize(s)}
                  >{s}</button>
                );
              })}
            </div>
          </div>

          <div className="colorways__buy">
            <div>
              <div style={{ fontSize: 11, letterSpacing: '0.18em', color: 'var(--ink-mute)', fontFamily: 'var(--f-display)' }}>
                PRICE — TAX INCL.
              </div>
              <div className="colorways__price"><span className="currency">¥</span>22,000</div>
            </div>
            <button className="cart-btn">
              カートに追加 <span className="arr"><IconArrow /></span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Quote
   ============================================ */
function Quote() {
  return (
    <section className="quote" id="voice">
      <div className="quote__inner">
        <div className="quote__avatar reveal">KH</div>
        <div>
          <div className="quote__body reveal" data-delay="1">
            「コートで一歩目が違う。ポンプを締めた瞬間、足と靴が一体になる感覚。
            この靴は、自分のプレースタイルそのものだ。」
          </div>
          <div className="quote__meta reveal" data-delay="2">
            <strong>KOTA HARADA</strong> — PRO BASKETBALL PLAYER / TOKYO
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CTA + Countdown
   ============================================ */
function useCountdown(target) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const diff = Math.max(0, target - now);
  const d = Math.floor(diff / (1000 * 60 * 60 * 24));
  const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const m = Math.floor((diff / (1000 * 60)) % 60);
  const s = Math.floor((diff / 1000) % 60);
  return { d, h, m, s };
}

function CTA() {
  // 2026-07-07 launch
  const target = useMemo(() => new Date('2026-07-07T10:00:00+09:00').getTime(), []);
  const { d, h, m, s } = useCountdown(target);

  return (
    <section className="cta" id="order">
      <div className="cta__bg" />
      <div className="cta__inner">
        <div className="cta__small reveal">LIMITED RELEASE — 2026.07.07 10:00 JST</div>
        <h2 className="cta__big reveal" data-delay="1">
          <span className="hl">武器</span>を、手に入れろ。
        </h2>
        <p className="cta__sub reveal" data-delay="2">
          数量限定。先行予約は今すぐ。
        </p>
        <div className="cta__actions reveal" data-delay="3">
          <button className="btn-primary">予約する <IconArrow /></button>
          <button className="btn-ghost">ストアを探す</button>
        </div>
        <div className="cta__timer reveal" data-delay="4">
          {[
            { v: d, l: 'DAYS' },
            { v: h, l: 'HOURS' },
            { v: m, l: 'MIN' },
            { v: s, l: 'SEC' },
          ].map((c, i) => (
            <div className="cell" key={i}>
              <div className="v">{String(c.v).padStart(2, '0')}</div>
              <div className="l">{c.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Footer
   ============================================ */
function Footer() {
  const Soc = ({ d }) => (
    <a href="#" aria-label="social">
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
    </a>
  );
  return (
    <footer className="footer">
      <div className="footer__grid">
        <div className="footer__brand">
          <div className="mark">PUMP FURY ZONE.</div>
          <p>個性が武器になる。ポンプテクノロジーで、唯一無二のフィット。コートを支配する、新世代の一足。</p>
        </div>
        <div className="footer__col">
          <h4>PRODUCT</h4>
          <ul>
            <li><a href="#">概要</a></li>
            <li><a href="#">スペック</a></li>
            <li><a href="#">カラー</a></li>
            <li><a href="#">サイズガイド</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>SUPPORT</h4>
          <ul>
            <li><a href="#">配送について</a></li>
            <li><a href="#">返品・交換</a></li>
            <li><a href="#">よくある質問</a></li>
            <li><a href="#">お問い合わせ</a></li>
          </ul>
        </div>
        <div className="footer__col">
          <h4>COMPANY</h4>
          <ul>
            <li><a href="#">ストアロケーター</a></li>
            <li><a href="#">アスリート</a></li>
            <li><a href="#">サステナビリティ</a></li>
            <li><a href="#">プレスリリース</a></li>
          </ul>
        </div>
      </div>
      <div className="footer__base">
        <div>© 2026 PUMP FURY ZONE. ALL RIGHTS RESERVED.</div>
        <div className="footer__socials">
          <Soc d="M22 5.8a8.49 8.49 0 0 1-2.36.64 4.13 4.13 0 0 0 1.81-2.27 8.21 8.21 0 0 1-2.61 1 4.1 4.1 0 0 0-7 3.74 11.64 11.64 0 0 1-8.45-4.29 4.1 4.1 0 0 0 1.27 5.49A4.07 4.07 0 0 1 3 9.61v.05A4.11 4.11 0 0 0 6.29 13.7a4.13 4.13 0 0 1-1.08.15 4 4 0 0 1-.77-.07 4.11 4.11 0 0 0 3.83 2.85A8.22 8.22 0 0 1 3 18.41 8.39 8.39 0 0 1 2 18.35a11.63 11.63 0 0 0 6.29 1.85c7.55 0 11.68-6.25 11.68-11.67q0-.27 0-.53A8.25 8.25 0 0 0 22 5.8z" />
          <Soc d="M12 2.16c3.2 0 3.58 0 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s0 3.58-.07 4.85c-.15 3.23-1.67 4.77-4.92 4.92-1.27.06-1.64.07-4.85.07s-3.58 0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.18 15.58 2.16 15.2 2.16 12s0-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.18 8.8 2.16 12 2.16zM12 0C8.74 0 8.33 0 7.05.07c-4.35.2-6.78 2.62-6.98 6.98C0 8.33 0 8.74 0 12s0 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 24 8.74 24 12 24s3.67 0 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98C24 15.67 24 15.26 24 12s0-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67 0 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z" />
          <Soc d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </div>
      </div>
    </footer>
  );
}

/* ============================================
   App
   ============================================ */
function App() {
  useReveal();
  return (
    <>
      <Nav />
      <Hero />
      <Marquee />
      <Concept />
      <Features />
      <Showcase />
      <Stats />
      <Colorways />
      <Quote />
      <CTA />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
