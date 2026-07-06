import {
  ArrowUpRight,
  Gem,
  MapPin,
  MessageCircle,
  Phone,
  Ruler,
  Send,
  Sparkles,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { advantages, contactLinks, gallery, process, products } from './content';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

const navItems = ['Изделия', 'Материалы', 'Процесс', 'Контакты'];

function BrandMark() {
  return (
    <svg
      aria-label="Эмблема Open Quartz"
      className="brand-mark"
      fill="none"
      role="img"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="10" y="10" width="44" height="44" stroke="currentColor" strokeWidth="3" />
      <path d="M15 15L49 49" stroke="currentColor" strokeLinecap="square" strokeWidth="3" />
      <circle cx="25" cy="39" r="8.5" stroke="currentColor" strokeWidth="3" />
      <circle cx="41" cy="25" r="8.5" stroke="currentColor" strokeWidth="3" />
      <path d="M46 30L51 35" stroke="currentColor" strokeLinecap="square" strokeWidth="3" />
      <path d="M16 10L10 16M54 48L48 54" stroke="currentColor" strokeLinecap="square" strokeWidth="2" />
    </svg>
  );
}

function App() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formElement = event.currentTarget;
    setStatus('submitting');
    setError('');

    const form = new FormData(formElement);
    const payload = {
      name: String(form.get('name') ?? ''),
      phone: String(form.get('phone') ?? ''),
      message: String(form.get('message') ?? ''),
    };

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = (await response.json()) as { error?: string };
        throw new Error(body.error ?? 'Не удалось отправить заявку.');
      }

      setStatus('success');
      formElement.reset();
    } catch (submitError) {
      setStatus('error');
      setError(submitError instanceof Error ? submitError.message : 'Не удалось отправить заявку.');
    }
  };

  return (
    <main className="site-marble site-luxury min-h-screen overflow-hidden text-graphite">
      <section className="hero-section relative min-h-screen px-4 pb-12 pt-0 sm:px-6 lg:px-8">
        <div className="pointer-events-none absolute inset-0 stone-grid" />
        <header className="marble-nav relative z-10">
          <div className="topbar-inner">
            <a href="#top" className="topbar-brand" aria-label="Open Quartz">
              <BrandMark />
              <span className="font-display text-2xl font-semibold tracking-normal">Open Quartz</span>
            </a>
            <nav className="topbar-nav" aria-label="Основная навигация">
              {navItems.map((item) => (
                <a className="liquid-nav-link" href={`#${item.toLowerCase()}`} key={item}>
                  {item}
                </a>
              ))}
            </nav>
            <div className="topbar-actions">
              <a className="liquid-nav-link topbar-phone" href={contactLinks.phoneHref}>
                <Phone className="h-4 w-4" />
                {contactLinks.phone}
              </a>
              <a className="liquid-nav-link topbar-discuss" href="#контакты">
                Обсудить проект
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </header>

        <div id="top" className="relative z-10 mx-auto grid max-w-7xl gap-10 pt-14 lg:grid-cols-[1.02fr_.98fr] lg:items-end lg:pt-20">
          <div className="w-full max-w-[calc(100vw-2rem)] sm:max-w-3xl">
            <div className="hero-location mb-8 inline-flex items-center gap-3 border-l-2 border-brass bg-white/45 px-4 py-2 text-sm text-graphite/70">
              <MapPin className="h-4 w-4 text-moss" />
              Москва и Московская область
            </div>
            <h1 className="hero-title font-display text-[2.7rem] font-semibold leading-[0.96] tracking-normal text-graphite sm:text-7xl lg:text-8xl">
              <span className="block">Изделия из</span>
              <span className="block">натурального</span>
              <span className="block">камня и кварца</span>
              <span className="block">на заказ</span>
            </h1>
            <p className="hero-copy mt-8 max-w-2xl text-base leading-7 text-graphite/68 sm:text-lg sm:leading-8">
              <span className="block">Столешницы и подоконники.</span>
              <span className="block">Камины, раковины и детали под интерьер.</span>
              <span className="block">Покажем материалы, сделаем замер и монтаж.</span>
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a className="btn-primary" href={contactLinks.whatsapp}>
                <MessageCircle className="h-5 w-5" />
                Заказать показ материалов
              </a>
              <a className="btn-secondary" href="#контакты">
                Обсудить проект
                <ArrowUpRight className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div className="hero-slab relative min-h-[560px] rounded-sm p-4 shadow-slab">
            <div className="hero-avatar absolute left-6 top-6 z-20 w-36 border border-white/50 bg-white/70 p-2 backdrop-blur">
              <img src="/assets/open-quartz-avatar.jpg" alt="Open Quartz logo on marble" className="w-full" />
            </div>
            <div className="stone-panel stone-panel-large">
              <span>01</span>
              <strong>Кухонная столешница</strong>
            </div>
            <div className="stone-panel stone-panel-small">
              <span>02</span>
              <strong>Подоконник в тон интерьеру</strong>
            </div>
            <div className="hero-milestones absolute bottom-5 left-5 right-5 grid grid-cols-3 gap-3 text-xs uppercase tracking-[0.18em] text-white/78">
              <div className="border border-white/25 bg-graphite/40 p-3 backdrop-blur">замер</div>
              <div className="border border-white/25 bg-graphite/40 p-3 backdrop-blur">камень</div>
              <div className="border border-white/25 bg-graphite/40 p-3 backdrop-blur">монтаж</div>
            </div>
          </div>
        </div>
      </section>

      <section id="изделия" className="section-shell">
        <div className="section-kicker">
          <Gem className="h-4 w-4" />
          изделия
        </div>
        <div className="section-heading">
          <h2>Камень для поверхностей, которые видны каждый день</h2>
          <p>
            Подбираем материал не только по рисунку, но и по сценарию: кухня, ванная, входная
            зона, камин или отдельный предмет мебели.
          </p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, index) => (
            <article className="product-card" key={product.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-sm uppercase tracking-[0.16em] text-moss">{product.material}</p>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="материалы" className="section-shell grid gap-10 lg:grid-cols-[.86fr_1.14fr] lg:items-center">
        <div>
          <div className="section-kicker">
            <Sparkles className="h-4 w-4" />
            материалы
          </div>
          <div className="section-heading">
            <h2>Показываем камень до решения, а не после предоплаты</h2>
            <p>
              У натурального камня и кварца важны прожилка, глубина, оттенок в дневном и вечернем
              свете. Поэтому первый шаг - выбрать живую фактуру.
            </p>
          </div>
          <ul className="mt-8 space-y-4">
            {advantages.map((advantage) => (
              <li className="flex gap-4 border-t border-graphite/10 pt-4 text-graphite/72" key={advantage}>
                <span className="mt-1 h-2 w-2 shrink-0 bg-brass" />
                {advantage}
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-4 sm:grid-cols-3 lg:min-h-[520px]">
          {gallery.map((item, index) => (
            <article className={`material-card ${item.className}`} key={item.title}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="процесс" className="section-shell">
        <div className="section-kicker">
          <Ruler className="h-4 w-4" />
          процесс
        </div>
        <div className="section-heading">
          <h2>Понятный путь от образца до установленной поверхности</h2>
          <p>Страница остается легкой, но клиент сразу видит, что работа не заканчивается на продаже плиты.</p>
        </div>
        <div className="process-grid mt-12 grid gap-px overflow-hidden border border-graphite/10 bg-graphite/10 md:grid-cols-5">
          {process.map((step, index) => (
            <article className="process-card bg-stonewhite p-6" key={step.title}>
              <span className="text-sm text-brass">{String(index + 1).padStart(2, '0')}</span>
              <h3 className="mt-7 font-display text-3xl font-semibold">{step.title}</h3>
              <p className="mt-4 text-sm leading-6 text-graphite/66">{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="контакты" className="px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="contact-band mx-auto grid max-w-7xl gap-10 p-6 sm:p-10 lg:grid-cols-[.9fr_1.1fr] lg:p-12">
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-brass">контакты</p>
            <h2 className="mt-5 font-display text-5xl font-semibold leading-none text-white sm:text-6xl">
              Начнем с показа материалов
            </h2>
            <p className="mt-6 max-w-lg text-white/70">
              Напишите, что нужно изготовить. Open Quartz свяжется, уточнит размеры и предложит
              подходящие фактуры для вашего интерьера.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="contact-chip" href={contactLinks.phoneHref}>
                <Phone className="h-4 w-4" />
                {contactLinks.phone}
              </a>
              <a className="contact-chip" href={contactLinks.whatsapp}>
                WhatsApp
              </a>
              <a className="contact-chip" href={contactLinks.telegram}>
                Telegram
              </a>
              <a className="contact-chip" href={contactLinks.vk}>
                VK
              </a>
            </div>
          </div>

          <form className="lead-form" onSubmit={handleSubmit}>
            <label>
              <span>Имя</span>
              <input name="name" placeholder="Алексей" required />
            </label>
            <label>
              <span>Телефон</span>
              <input name="phone" placeholder="+7 900 000-00-00" required />
            </label>
            <label>
              <span>Что нужно сделать</span>
              <textarea name="message" placeholder="Например: столешница и фартук для кухни" required />
            </label>
            <button className="btn-light" disabled={status === 'submitting'} type="submit">
              <Send className="h-5 w-5" />
              {status === 'submitting' ? 'Отправляем...' : 'Отправить заявку'}
            </button>
            {status === 'success' && <p className="form-note success">Заявка отправлена. Скоро с вами свяжутся.</p>}
            {status === 'error' && <p className="form-note error">{error}</p>}
          </form>
        </div>
      </section>
    </main>
  );
}

export default App;
