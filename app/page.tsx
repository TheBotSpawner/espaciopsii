import Image from "next/image";
import { site } from "@/content/site";

// "texto con **negrita**" -> <b>
const rich = (t: string) =>
  t.split("**").map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part));

const precio = (n: number) => "$" + n.toLocaleString("es-AR");

const icons = {
  individual: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M10.5 6.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" />
      <path d="M6 20v-5.6c0-1.3.7-2.4 1.8-3l2-1c.8-.4 1.7-.4 2.5 0l2 1c1.1.6 1.8 1.7 1.8 3V20" />
      <path d="M4 20h16" />
    </svg>
  ),
  pareja: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M7.8 10.2a2 2 0 1 0-2.1-3.3 2 2 0 0 0 2.1 3.3Z" />
      <path d="M16.2 10.2a2 2 0 1 0 2.1-3.3 2 2 0 0 0-2.1 3.3Z" />
      <path d="M3.8 20a6.5 6.5 0 0 1 8.2-5.7" />
      <path d="M20.2 20a6.5 6.5 0 0 0-8.2-5.7" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
      <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
    </svg>
  ),
  youtube: (
    <svg viewBox="0 0 576 512" fill="currentColor" aria-hidden="true">
      <path d="M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z" />
    </svg>
  ),
};

const nav = [
  ["#conoceme", "Conoceme"],
  ["#formacion", "Formación"],
  ["#necesito-terapia", "¿Necesito terapia?"],
  ["#preguntas", "Preguntas frecuentes"],
];

export default function Home() {
  const { hero, sobreMi, formacion, necesitoTerapia: nt, sesiones, testimonios, cierre, faq, redes } = site;

  return (
    <>
      <header className="header">
        <a href="#inicio" className="brand">
          <Image src="/logo.png" alt="" width={44} height={44} priority />
          <span>{site.nombre}</span>
        </a>
        <nav className="nav">
          {nav.map(([href, label]) => (
            <a key={href} href={href}>{label}</a>
          ))}
        </nav>
        <a href="#sesiones" className="btn btn-sm">Reservar sesión</a>
        <details className="menu">
          <summary aria-label="Abrir menú"><span /><span /><span /></summary>
          <nav>
            {nav.map(([href, label]) => (
              <a key={href} href={href}>{label}</a>
            ))}
            <a href="#sesiones">Reservar sesión</a>
          </nav>
        </details>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="wrap">
            <p className="eyebrow">Psicología · Sexología</p>
            <h1>{hero.titulo[0]}<br /><em>{hero.titulo[1]}</em></h1>
            <p className="lead">{hero.subtitulo}</p>
            <div className="actions">
              <a href="#sesiones" className="btn">{hero.boton}</a>
              <a href="#conoceme" className="link">Conoceme →</a>
            </div>
          </div>
        </section>

        <section id="conoceme" className="section white">
          <div className="wrap split">
            <div className="video-frame">
              <video
                src="/video-presentacion.mp4"
                poster="/video-poster.jpg"
                controls
                playsInline
                preload="metadata"
                controlsList="nodownload"
              />
            </div>
            <div>
              <p className="eyebrow">{sobreMi.rol.join(" · ")}</p>
              <h2>{sobreMi.nombre}</h2>
              {sobreMi.parrafos.map((p, i) => <p key={i} className="body">{rich(p)}</p>)}
              <a href="#sesiones" className="btn">{sobreMi.boton}</a>
            </div>
          </div>
        </section>

        <section id="formacion" className="section">
          <div className="wrap narrow center">
            <p className="eyebrow">Formación</p>
            <h2>{formacion.titulo}</h2>
            {formacion.parrafos.map((p, i) => <p key={i} className="body">{p}</p>)}
            <ul className="chips">
              <li>Lic. en Psicología</li>
              <li>Posgrado en Psicoanálisis · UBA</li>
              <li>Sexología · SASH</li>
              <li>MN 71.920</li>
            </ul>
          </div>
        </section>

        <section id="necesito-terapia" className="section white">
          <div className="wrap split">
            <div>
              <p className="eyebrow">Guía breve</p>
              <h2>{nt.titulo}</h2>
              <p className="body">{nt.intro}</p>
            </div>
            <div className="checklist">
              {nt.preguntas.map((q) => (
                <label key={q}>
                  <input type="checkbox" />
                  <span>{q}</span>
                </label>
              ))}
              <p className="muted">{nt.cierre}</p>
              <a href="#sesiones" className="btn">{nt.boton}</a>
            </div>
          </div>
        </section>

        <section id="sesiones" className="section">
          <div className="wrap">
            <div className="center">
              <p className="eyebrow">Sesiones</p>
              <h2>{sesiones.titulo}</h2>
            </div>
            <div className="cards">
              {sesiones.items.map((s) => (
                <article key={s.titulo} className="card">
                  <div className="card-head">
                    <span className="badge">{icons[s.icono as "individual" | "pareja"]}</span>
                    <div>
                      <h3>{s.titulo}</h3>
                      <p className="muted">{s.modalidad}</p>
                    </div>
                  </div>
                  {s.precio !== null && <p className="price">{precio(s.precio)} <small>{s.detalle}</small></p>}
                  <ul className="ticks">
                    {s.puntos.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                  <a href={s.link} target="_blank" rel="noopener" className="btn block">Reservar sesión →</a>
                  <p className="muted small center">{sesiones.nota}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section white">
          <div className="wrap">
            <div className="center">
              <h2>{testimonios.titulo}</h2>
              <p className="lead">{testimonios.subtitulo}</p>
            </div>
            <div className="quotes">
              {testimonios.items.map((t) => (
                <figure key={t.autor} className="quote">
                  <Image src="/comillas.png" alt="" width={36} height={36} />
                  <blockquote>{t.texto}</blockquote>
                  <figcaption>{t.autor}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="section cta">
          <div className="wrap split">
            <div>
              <h2 className="big">{cierre.titulo}</h2>
              <p className="body">{cierre.texto}</p>
              <a href="#sesiones" className="btn">{cierre.boton}</a>
            </div>
            <div className="arch">
              <Image src="/gabriela.jpg" alt={site.nombre} width={1024} height={1536} sizes="(max-width: 900px) 90vw, 480px" />
            </div>
          </div>
        </section>

        <section id="preguntas" className="section white">
          <div className="wrap narrow">
            <div className="center">
              <p className="eyebrow">Dudas</p>
              <h2>{faq.titulo}</h2>
            </div>
            <div className="faq">
              {faq.items.map((f, i) => (
                <details key={f.pregunta} open={i === 0}>
                  <summary>{f.pregunta}</summary>
                  <p>{f.respuesta}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <Image src="/logo.png" alt="" width={72} height={72} />
          <p className="footer-name">{site.nombre}</p>
          <p className="muted">{site.lema}</p>
          <div className="social">
            <a href={redes.instagram} target="_blank" rel="noopener" aria-label="Instagram">{icons.instagram}</a>
            <a href={redes.youtube} target="_blank" rel="noopener" aria-label="YouTube">{icons.youtube}</a>
          </div>
          <p className="muted small">© {new Date().getFullYear()} {site.nombre}. Todos los derechos reservados.</p>
        </div>
      </footer>
    </>
  );
}
