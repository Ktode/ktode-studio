import './styles/main.css';
import {
  CASSETTE_TRACKS,
  ENTRE_QUADRAS,
  PIXEL_GAIA,
  STUDIO_CONTACT,
  STUDIO_PILLARS,
  type GameTab,
} from './data/studio';
import { audioEngine } from './audio/synth';
import { mountCrtHeroCanvas } from './components/crtBg';

type ThemeMode = 'orange' | 'phosphor' | 'print';
type HeroChannel = 'ch0' | 'ch1' | 'ch2';

function renderEqLiveCover(mini = false): string {
  const petals = Array.from({ length: 6 }, (_, i) => `<span class="eq-petal" style="--i:${i + 1}"></span>`).join('');
  return `
    <div class="eq-cover is-visible ${mini ? 'eq-cover--mini' : ''}" data-eq-parallax>
      <div class="eq-layer eq-fundo"></div>
      <div class="eq-voo">
        <div class="eq-heli"></div>
        <div class="eq-facho"></div>
      </div>
      <div class="eq-layer eq-figuras"></div>
      <div class="eq-giros" aria-hidden="true">
        <i class="eq-giro"></i>
        <i class="eq-giro eq-giro--blue"></i>
        <i class="eq-giro"></i>
        <i class="eq-giro eq-giro--blue"></i>
      </div>
      <div class="eq-petals" aria-hidden="true">${petals}</div>
      <div class="eq-vignette"></div>
      <div class="eq-logo-overlay">
        <img src="/assets/entrequadras/marca.svg" alt="Logotipo Entre Quadras" />
      </div>
    </div>
  `;
}

function renderTabPanel(tab: GameTab): string {
  return `
    <h4 class="tab-headline">${tab.headline}</h4>
    <p class="tab-body">${tab.body}</p>
    <ul class="highlight-grid">
      ${tab.highlights.map((h) => `<li>${h}</li>`).join('')}
    </ul>
  `;
}

function renderApp(): string {
  return `
    <div class="degauss-flash" id="degaussFlash" aria-hidden="true"></div>

    <!-- HEADER / TELEMETRY NAV -->
    <header class="site-header">
      <div class="wrap nav-inner">
        <a href="#topo" class="brand-lockup" aria-label="Katode Studio — Início">
          <span class="k-mark" aria-hidden="true"></span>
          <span class="brand-words">
            <span class="brand-name">KATODE</span>
            <span class="brand-sub">STUDIO</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="Navegação principal">
          <a href="#jogos" class="nav-link is-active" data-nav="jogos">Jogos</a>
          <a href="#oficina" class="nav-link" data-nav="oficina">Oficina</a>
          <a href="#contato" class="nav-link" data-nav="contato">Contato</a>
        </nav>

        <div class="nav-controls">
          <div class="signal-switch" role="group" aria-label="Modo de sinal CRT">
            <button type="button" class="signal-btn is-active" data-theme-btn="orange" title="Sinal Laranja CRT (Tecla M)">
              <span class="signal-dot signal-dot--orange"></span>
              <span class="signal-text">CRT</span>
            </button>
            <button type="button" class="signal-btn" data-theme-btn="phosphor" title="Fósforo Verde P31 (Tecla M)">
              <span class="signal-dot signal-dot--green"></span>
              <span class="signal-text">P31</span>
            </button>
            <button type="button" class="signal-btn" data-theme-btn="print" title="Modo Papel Técnico (Tecla M)">
              <span class="signal-dot signal-dot--print"></span>
              <span class="signal-text">INK</span>
            </button>
          </div>

          <button type="button" class="sfx-btn" id="sfxToggle" aria-pressed="false" title="Ativar ou silenciar cliques de hardware">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path id="sfxWave" d="M15.54 8.46a5 5 0 0 1 0 7.07" opacity="0.35"></path>
            </svg>
            <span id="sfxLabel">SFX OFF</span>
          </button>
        </div>
      </div>
    </header>

    <main id="topo">
      <!-- HERO — CRT BROADCAST STAGE -->
      <section class="hero">
        <canvas class="hero-canvas" id="heroCanvas" aria-hidden="true"></canvas>

        <div class="wrap hero-grid">
          <div class="hero-copy">
            <div class="nameplate">
              <span>[ K ] KATODE • STUDIO</span>
              <span class="nameplate-live">
                <span class="live-pulse" aria-hidden="true"></span>
                SINAL ATIVO
              </span>
            </div>

            <h1 class="hero-title">
              Mundos densos.<br />
              <span class="hero-title-accent">Alta voltagem.</span>
            </h1>

            <p class="hero-lead">
              Estúdio independente de games nascido em Brasília. Criamos simulações obsessivas — de
              <strong>Entre Quadras</strong> (128 km² de Brasília em mundo aberto 3D) a
              <strong>PixelGaia</strong> (um planeta vivo em 16-bit) — que rodam direto no navegador, sem download.
            </p>

            <div class="hero-actions">
              <a href="#jogos" class="btn btn--primary">
                <span>Explorar catálogo</span>
                <span aria-hidden="true">↓</span>
              </a>
              <button type="button" class="btn btn--secondary" data-open-crt="entrequadras">
                <span>Entre Quadras</span>
                <span aria-hidden="true">▶</span>
              </button>
              <button type="button" class="btn btn--secondary" data-open-crt="pixelgaia">
                <span>PixelGaia</span>
                <span aria-hidden="true">▶</span>
              </button>
            </div>

            <div class="hero-meta-bar">
              <div class="hero-press">
                PRESS ANY BUTTON TO START // ${STUDIO_CONTACT.version}<span class="blink">_</span>
              </div>
              <div class="kbd-hint" aria-hidden="true">
                <span><kbd class="kbd">1</kbd>Entre Quadras</span>
                <span><kbd class="kbd">2</kbd>PixelGaia</span>
                <span><kbd class="kbd">M</kbd>Modo CRT</span>
              </div>
            </div>
          </div>

          <!-- Interactive CRT Monitor Chassis -->
          <div class="crt-chassis">
            <img
              src="/assets/brand/tape-voltage.png"
              alt="Fita adesiva Katode Studio 100M Voltage"
              class="crt-tape-accent"
            />
            <div class="crt-top-strip">
              <span class="crt-model">
                <span class="k-mark" aria-hidden="true"></span>
                KATODE TRINITRON // MK-IV
              </span>
              <span id="heroCrtReadout">CH-00 · SINAL CATÓDICO</span>
            </div>

            <div class="crt-screen-frame" id="heroCrtScreen">
              <div class="crt-osd">
                <span class="crt-osd-badge" id="heroOsdBadge">AV-0 // STANDBY</span>
                <button type="button" class="crt-osd-cta" id="heroOsdCta" hidden>ABRIR CANAL ↗</button>
              </div>
              <div class="crt-screen-content" id="heroScreenContent"></div>
              <div class="crt-scanlines" aria-hidden="true"></div>
            </div>

            <div class="crt-controls-bar" role="tablist" aria-label="Canais do monitor CRT">
              <button type="button" class="crt-ch-btn is-active" data-hero-ch="ch0" role="tab" aria-selected="true">
                <span class="crt-ch-num">CH-00</span>
                <span class="crt-ch-name">KATODE BOOT</span>
              </button>
              <button type="button" class="crt-ch-btn" data-hero-ch="ch1" role="tab" aria-selected="false">
                <span class="crt-ch-num">CH-01</span>
                <span class="crt-ch-name">ENTRE QUADRAS</span>
              </button>
              <button type="button" class="crt-ch-btn" data-hero-ch="ch2" role="tab" aria-selected="false">
                <span class="crt-ch-num">CH-02</span>
                <span class="crt-ch-name">PIXELGAIA</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 01 — CATÁLOGO DE JOGOS -->
      <section class="section" id="jogos">
        <div class="wrap">
          <div class="section-header" data-reveal>
            <div>
              <div class="section-eyebrow">01 // CATÁLOGO ATIVO — 02 TÍTULOS JOGÁVEIS</div>
              <h2 class="section-title">Dois mundos.<br />Zero download.</h2>
            </div>
            <p class="section-aside">
              Ambos os jogos abrem em segundos direto no navegador ou no celular — com motores próprios, áudio sob medida e salvamento local offline.
            </p>
          </div>

          <div class="games-stack">
            <!-- FLAGSHIP 01: ENTRE QUADRAS -->
            <article class="game-dossier" id="entrequadras" data-reveal>
              <div class="dossier-topbar">
                <div class="dossier-id">
                  <span class="channel-pill">${ENTRE_QUADRAS.channel}</span>
                  <span>${ENTRE_QUADRAS.code} // ${ENTRE_QUADRAS.name}</span>
                </div>
                <div class="dossier-status">
                  <span class="live-pulse" aria-hidden="true"></span>
                  <span>${ENTRE_QUADRAS.status}</span>
                </div>
              </div>

              <div class="stage-wrap">
                <div class="stage-viewport" id="eqStage">
                  ${renderEqLiveCover(false)}
                  ${ENTRE_QUADRAS.views
                    .filter((v) => !v.isLiveCover)
                    .map(
                      (v) => `
                        <img
                          src="${v.src}"
                          alt="Entre Quadras — ${v.label}"
                          class="stage-img stage-img--contain"
                          data-eq-frame="${v.id}"
                          loading="lazy"
                        />
                      `
                    )
                    .join('')}
                  <div class="stage-caption-bar">
                    <p class="stage-caption-text">
                      <span class="stage-caption-code" id="eqCapCode">${ENTRE_QUADRAS.views[0].code}</span>
                      <span id="eqCapText">${ENTRE_QUADRAS.views[0].caption}</span>
                    </p>
                  </div>
                </div>

                <div class="stage-switcher" role="tablist" aria-label="Câmeras e mapas de Entre Quadras">
                  ${ENTRE_QUADRAS.views
                    .map(
                      (v, idx) => `
                        <button
                          type="button"
                          class="cam-btn ${idx === 0 ? 'is-active' : ''}"
                          data-eq-view="${v.id}"
                          role="tab"
                          aria-selected="${idx === 0 ? 'true' : 'false'}"
                        >
                          <span class="cam-code">${v.code}</span>
                          <span>${v.label}</span>
                        </button>
                      `
                    )
                    .join('')}
                </div>
              </div>

              <div class="dossier-body">
                <div class="dossier-head">
                  <div class="dossier-title-group">
                    <div class="dossier-genre">${ENTRE_QUADRAS.genre}</div>
                    <h3 class="dossier-title">${ENTRE_QUADRAS.name}</h3>
                    <p class="dossier-tagline">${ENTRE_QUADRAS.tagline}</p>
                  </div>
                  <div class="dossier-cta-group">
                    <a
                      href="${ENTRE_QUADRAS.url}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn btn--primary"
                    >
                      <span>Jogar agora</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <button type="button" class="btn btn--secondary" data-open-crt="entrequadras">
                      <span>Abrir no monitor CRT</span>
                    </button>
                  </div>
                </div>

                <div class="stats-rail">
                  ${ENTRE_QUADRAS.stats
                    .map(
                      (s) => `
                        <div class="stat-cell">
                          <div class="stat-value">${s.value}</div>
                          <div class="stat-label">${s.label}</div>
                          <div class="stat-detail">${s.detail}</div>
                        </div>
                      `
                    )
                    .join('')}
                </div>

                <div class="dossier-tabs-layout">
                  <div class="tab-list" role="tablist" aria-label="Detalhes de Entre Quadras">
                    ${ENTRE_QUADRAS.tabs
                      .map(
                        (t, idx) => `
                          <button
                            type="button"
                            class="tab-trigger ${idx === 0 ? 'is-active' : ''}"
                            data-tab-group="eq"
                            data-tab-id="${t.id}"
                            role="tab"
                            aria-selected="${idx === 0 ? 'true' : 'false'}"
                          >
                            <span class="tab-trigger-name">${t.label}</span>
                            <span class="tab-trigger-code">${t.code}</span>
                          </button>
                        `
                      )
                      .join('')}
                  </div>
                  <div class="tab-panel" id="eqTabPanel">
                    ${renderTabPanel(ENTRE_QUADRAS.tabs[0])}
                  </div>
                </div>

                <div class="dossier-badges">
                  ${ENTRE_QUADRAS.badges.map((b) => `<span class="spec-chip">${b}</span>`).join('')}
                </div>
              </div>
            </article>

            <!-- FLAGSHIP 02: PIXELGAIA -->
            <article class="game-dossier game-dossier--gaia" id="pixelgaia" data-reveal>
              <div class="dossier-topbar">
                <div class="dossier-id">
                  <span class="channel-pill channel-pill--gaia">${PIXEL_GAIA.channel}</span>
                  <span>${PIXEL_GAIA.code} // ${PIXEL_GAIA.name}</span>
                </div>
                <div class="dossier-status">
                  <span class="live-pulse" aria-hidden="true"></span>
                  <span>${PIXEL_GAIA.status}</span>
                </div>
              </div>

              <div class="stage-wrap">
                <div class="stage-viewport" id="pgStage">
                  ${PIXEL_GAIA.eras
                    .map(
                      (era, idx) => `
                        <img
                          src="${era.src}"
                          alt="PixelGaia — ${era.label}"
                          class="stage-img ${era.pixelated ? 'stage-img--pixelated' : ''} ${idx === 0 ? 'is-visible' : ''}"
                          data-pg-frame="${era.id}"
                          loading="${idx === 0 ? 'eager' : 'lazy'}"
                        />
                      `
                    )
                    .join('')}
                  <div class="stage-caption-bar">
                    <p class="stage-caption-text">
                      <span class="stage-caption-code" id="pgCapCode">${PIXEL_GAIA.eras[0].code}</span>
                      <span id="pgCapText">${PIXEL_GAIA.eras[0].caption}</span>
                    </p>
                  </div>
                </div>

                <div class="stage-switcher" role="tablist" aria-label="Linha do tempo Memórias de Gaia">
                  ${PIXEL_GAIA.eras
                    .map(
                      (era, idx) => `
                        <button
                          type="button"
                          class="cam-btn ${idx === 0 ? 'is-active' : ''}"
                          data-pg-era="${era.id}"
                          role="tab"
                          aria-selected="${idx === 0 ? 'true' : 'false'}"
                        >
                          <span class="cam-code">${era.code}</span>
                          <span>${era.label}</span>
                        </button>
                      `
                    )
                    .join('')}
                  <button type="button" class="autoplay-pill is-on" id="pgAutoplay" aria-pressed="true">
                    ● AUTOPLAY
                  </button>
                </div>
              </div>

              <div class="dossier-body">
                <div class="dossier-head">
                  <div class="dossier-title-group">
                    <div class="dossier-genre">${PIXEL_GAIA.genre}</div>
                    <h3 class="dossier-title">${PIXEL_GAIA.name}</h3>
                    <p class="dossier-tagline">${PIXEL_GAIA.tagline}</p>
                  </div>
                  <div class="dossier-cta-group">
                    <a
                      href="${PIXEL_GAIA.url}"
                      target="_blank"
                      rel="noopener noreferrer"
                      class="btn btn--gaia"
                    >
                      <span>Jogar agora</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <button type="button" class="btn btn--secondary" data-open-crt="pixelgaia">
                      <span>Abrir no monitor CRT</span>
                    </button>
                  </div>
                </div>

                <div class="stats-rail">
                  ${PIXEL_GAIA.stats
                    .map(
                      (s) => `
                        <div class="stat-cell">
                          <div class="stat-value">${s.value}</div>
                          <div class="stat-label">${s.label}</div>
                          <div class="stat-detail">${s.detail}</div>
                        </div>
                      `
                    )
                    .join('')}
                </div>

                <div class="dossier-tabs-layout">
                  <div class="tab-list" role="tablist" aria-label="Detalhes de PixelGaia">
                    ${PIXEL_GAIA.tabs
                      .map(
                        (t, idx) => `
                          <button
                            type="button"
                            class="tab-trigger ${idx === 0 ? 'is-active' : ''}"
                            data-tab-group="pg"
                            data-tab-id="${t.id}"
                            role="tab"
                            aria-selected="${idx === 0 ? 'true' : 'false'}"
                          >
                            <span class="tab-trigger-name">${t.label}</span>
                            <span class="tab-trigger-code">${t.code}</span>
                          </button>
                        `
                      )
                      .join('')}
                  </div>
                  <div class="tab-panel" id="pgTabPanel">
                    ${renderTabPanel(PIXEL_GAIA.tabs[0])}
                  </div>
                </div>

                <div class="dossier-badges">
                  ${PIXEL_GAIA.badges.map((b) => `<span class="spec-chip">${b}</span>`).join('')}
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- SECTION 02 — OFICINA KATODE (DNA & INTERACTIVE HARDWARE BENCH) -->
      <section class="section" id="oficina">
        <div class="wrap">
          <div class="section-header" data-reveal>
            <div>
              <div class="section-eyebrow">02 // OFICINA KATODE — ENGENHARIA & IDENTIDADE</div>
              <h2 class="section-title">Código artesanal.<br />Alma de tubo.</h2>
            </div>
            <p class="section-aside">
              Sem engines inchadas, sem burocracia de instalação. Construímos sistemas profundos com estética tátil de hardware analógico.
            </p>
          </div>

          <div class="lab-grid">
            <div class="pillars-grid" data-reveal>
              ${STUDIO_PILLARS.map(
                (p) => `
                  <div class="pillar-card">
                    <div class="pillar-head">
                      <span>${p.code}</span>
                      <span>[${p.index}]</span>
                    </div>
                    <h3 class="pillar-title">${p.title}</h3>
                    <p class="pillar-desc">${p.description}</p>
                  </div>
                `
              ).join('')}
            </div>

            <div class="bench-stack" data-reveal>
              <!-- Interactive Katode Cassette Deck -->
              <div class="cassette-deck" id="cassetteDeck">
                <div class="deck-header">
                  <span>KATODE DECK // WEB AUDIO SYNTH</span>
                  <span class="deck-led">
                    <span class="deck-led-dot" aria-hidden="true"></span>
                    <span id="deckStatus">STANDBY</span>
                  </span>
                </div>

                <div class="deck-bay">
                  <div class="cassette-shell">
                    <img src="/assets/brand/cassette.png" alt="Fita cassete Katode K" />
                  </div>
                  <div class="deck-info">
                    <div class="deck-track-code" id="trackCode">${CASSETTE_TRACKS[0].code}</div>
                    <div class="deck-track-title" id="trackTitle">${CASSETTE_TRACKS[0].title}</div>
                    <p class="deck-track-sub" id="trackSub">${CASSETTE_TRACKS[0].subtitle}</p>
                    <canvas class="scope-canvas" id="scopeCanvas" width="320" height="88" aria-label="Osciloscópio de áudio"></canvas>
                    <div class="deck-transport">
                      <button type="button" class="transport-btn" id="tapePrev" aria-label="Faixa anterior">◀◀</button>
                      <button type="button" class="transport-btn transport-btn--play" id="tapePlay">▶ PLAY TAPE</button>
                      <button type="button" class="transport-btn" id="tapeNext" aria-label="Próxima faixa">▶▶</button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Chrome K Emblem + Hazard Directive Plate -->
              <div class="artifacts-row">
                <div class="artifact-card chrome-k-stage" id="chromeCard">
                  <img
                    src="/assets/brand/k-chrome.png"
                    alt="Emblema metálico Katode K"
                    class="chrome-k-img"
                    id="chromeK"
                  />
                  <span class="artifact-label">CHASSIS EMBLEM // 01</span>
                </div>

                <div class="artifact-card">
                  <div class="hazard-plate" aria-label="Katode Directive Tournament">
                    <div class="hazard-stripes" aria-hidden="true"></div>
                    <div class="hazard-core">
                      <div class="hazard-title">KATODE</div>
                      <div class="hazard-sub">DIRECTIVE // TOURNAMENT</div>
                    </div>
                    <div class="hazard-stripes" aria-hidden="true"></div>
                  </div>
                  <span class="artifact-label">STUDIO SEAL // 100M V</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 03 — CONTATO / TRANSMISSÃO -->
      <section class="section contact-section" id="contato">
        <div class="wrap">
          <div class="section-header" data-reveal>
            <div>
              <div class="section-eyebrow">03 // TRANSMISSÃO — CONTATO & PARCERIAS</div>
              <h2 class="section-title">Abra um canal<br />com o estúdio.</h2>
            </div>
            <p class="section-aside">
              Imprensa, parcerias criativas, feedback sobre Entre Quadras e PixelGaia ou ideias de alto risco — manda sinal direto.
            </p>
          </div>

          <div class="contact-grid" data-reveal>
            <div>
              <div class="contact-plate">[ K ] KATODE • STUDIO</div>
              <p class="contact-copy">
                Operando direto de <strong>${STUDIO_CONTACT.location}</strong> (${STUDIO_CONTACT.coords}).
                Cada jogo do catálogo é construído, testado e atualizado de forma independente — sua mensagem chega direto a quem programa.
              </p>

              <div class="email-bar">
                <a href="mailto:${STUDIO_CONTACT.email}" class="email-address">${STUDIO_CONTACT.email}</a>
                <button type="button" class="btn btn--secondary" id="copyEmailBtn">
                  Copiar e-mail
                </button>
              </div>

              <div class="socials-grid">
                ${STUDIO_CONTACT.links
                  .map(
                    (l) => `
                      <a href="${l.href}" target="_blank" rel="noopener noreferrer" class="social-link">
                        <div>
                          <div class="social-name">${l.label}</div>
                          <div class="social-handle">${l.handle}</div>
                        </div>
                        <span aria-hidden="true">↗</span>
                      </a>
                    `
                  )
                  .join('')}
              </div>
            </div>

            <form class="transmission-box" id="contactForm">
              <div class="transmission-stamp" aria-hidden="true"></div>
              <h3 class="form-title">Enviar transmissão</h3>
              <p class="form-sub">Monta uma mensagem pronta no seu cliente de e-mail ou copia o texto formatado.</p>

              <div class="field-row">
                <label class="field-label" for="msgName">Seu nome / organização</label>
                <input class="field-input" id="msgName" name="name" type="text" placeholder="Ex.: Ana · Revista Indie BR" required />
              </div>

              <div class="field-row">
                <label class="field-label" for="msgTopic">Assunto</label>
                <input class="field-input" id="msgTopic" name="topic" type="text" placeholder="Feedback sobre Entre Quadras / PixelGaia / Parceria" required />
              </div>

              <div class="field-row">
                <label class="field-label" for="msgBody">Mensagem</label>
                <textarea class="field-textarea" id="msgBody" name="body" placeholder="Escreva sua mensagem aqui..." required></textarea>
              </div>

              <div class="form-footer">
                <button type="submit" class="btn btn--primary">Abrir no e-mail ↗</button>
                <span class="form-status" id="formStatus" role="status" aria-live="polite"></span>
              </div>
            </form>
          </div>

          <footer class="site-footer">
            <div>MADE BY KATODE STUDIO · ${STUDIO_CONTACT.location} · © 2026</div>
            <div>ENTRE QUADRAS · PIXELGAIA · ${STUDIO_CONTACT.version}</div>
          </footer>
        </div>
      </section>
    </main>

    <!-- FULLSCREEN CRT GAME MODAL -->
    <div class="crt-modal" id="crtModal" role="dialog" aria-modal="true" aria-labelledby="crtModalTitle" hidden>
      <div class="crt-modal-bar">
        <div class="crt-modal-title" id="crtModalTitle">
          <span class="k-mark" aria-hidden="true"></span>
          <span id="crtModalLabel">KATODE CRT</span>
        </div>
        <div class="crt-modal-actions">
          <button type="button" class="modal-btn" id="modalScanBtn">SCANLINES: OFF</button>
          <a href="#" target="_blank" rel="noopener noreferrer" class="modal-btn modal-btn--accent" id="modalExtLink">
            TELA CHEIA ↗
          </a>
          <button type="button" class="modal-btn" id="modalCloseBtn">FECHAR [ESC]</button>
        </div>
      </div>
      <div class="crt-modal-stage">
        <div class="crt-modal-bezel">
          <iframe class="crt-modal-iframe" id="crtModalIframe" title="Jogo Katode Studio" allow="fullscreen; autoplay; gamepad"></iframe>
          <div class="crt-modal-scan" aria-hidden="true"></div>
        </div>
      </div>
    </div>
  `;
}

function init(): void {
  const root = document.getElementById('app');
  if (!root) return;
  root.innerHTML = renderApp();

  // 1. Hero Cathode-Ray Background Canvas
  const heroCanvas = document.getElementById('heroCanvas') as HTMLCanvasElement | null;
  if (heroCanvas) {
    mountCrtHeroCanvas(heroCanvas);
  }

  // 2. 3-Position Signal Theme Switcher (ORANGE / PHOSPHOR / PRINT)
  const themes: ThemeMode[] = ['orange', 'phosphor', 'print'];
  let currentTheme: ThemeMode = (localStorage.getItem('katode-theme') as ThemeMode) || 'orange';
  if (!themes.includes(currentTheme)) currentTheme = 'orange';

  const degaussEl = document.getElementById('degaussFlash');
  const applyTheme = (mode: ThemeMode, animate = false) => {
    currentTheme = mode;
    document.documentElement.setAttribute('data-theme', mode);
    try {
      localStorage.setItem('katode-theme', mode);
    } catch {
      // ignore storage errors
    }
    document.querySelectorAll<HTMLButtonElement>('[data-theme-btn]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.themeBtn === mode);
    });
    if (animate && degaussEl) {
      degaussEl.classList.remove('active');
      void degaussEl.offsetWidth;
      degaussEl.classList.add('active');
      audioEngine.playChannelSwitch();
    }
  };
  applyTheme(currentTheme, false);

  document.querySelectorAll<HTMLButtonElement>('[data-theme-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = btn.dataset.themeBtn as ThemeMode;
      if (m && m !== currentTheme) applyTheme(m, true);
    });
  });

  // 3. Hardware SFX Toggle
  const sfxBtn = document.getElementById('sfxToggle') as HTMLButtonElement | null;
  const sfxLabel = document.getElementById('sfxLabel');
  const sfxWave = document.getElementById('sfxWave');
  sfxBtn?.addEventListener('click', () => {
    const on = audioEngine.toggleSfx();
    sfxBtn.classList.toggle('is-on', on);
    sfxBtn.setAttribute('aria-pressed', String(on));
    if (sfxLabel) sfxLabel.textContent = on ? 'SFX ON' : 'SFX OFF';
    if (sfxWave) sfxWave.setAttribute('opacity', on ? '1' : '0.35');
  });

  // 4. Hero CRT Monitor Channel Switcher
  const heroScreen = document.getElementById('heroScreenContent');
  const heroReadout = document.getElementById('heroCrtReadout');
  const heroOsdBadge = document.getElementById('heroOsdBadge');
  const heroOsdCta = document.getElementById('heroOsdCta') as HTMLButtonElement | null;
  let activeHeroCh: HeroChannel = 'ch0';

  const setHeroChannel = (ch: HeroChannel, sound = true) => {
    activeHeroCh = ch;
    if (sound) audioEngine.playChannelSwitch();

    document.querySelectorAll<HTMLButtonElement>('[data-hero-ch]').forEach((btn) => {
      const active = btn.dataset.heroCh === ch;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (!heroScreen) return;
    if (ch === 'ch0') {
      if (heroReadout) heroReadout.textContent = 'CH-00 · SINAL CATÓDICO';
      if (heroOsdBadge) heroOsdBadge.textContent = 'AV-0 // KATODE OS';
      if (heroOsdCta) heroOsdCta.hidden = true;
      heroScreen.innerHTML = `
        <div class="crt-boot">
          <div class="crt-boot-lockup">
            <span class="k-mark" aria-hidden="true"></span>
            <div class="crt-boot-text">
              <div class="crt-boot-title">KATODE</div>
              <div class="crt-boot-sub">STUDIO</div>
            </div>
          </div>
          <div class="crt-boot-prompt">PRESS ANY BUTTON TO START // ${STUDIO_CONTACT.version}</div>
        </div>
      `;
    } else if (ch === 'ch1') {
      if (heroReadout) heroReadout.textContent = 'CH-01 · ENTRE QUADRAS';
      if (heroOsdBadge) heroOsdBadge.textContent = 'CH-01 // BRASÍLIA 3D';
      if (heroOsdCta) {
        heroOsdCta.hidden = false;
        heroOsdCta.textContent = 'VER DOSSIÊ ↓';
        heroOsdCta.onclick = () => document.getElementById('entrequadras')?.scrollIntoView({ behavior: 'smooth' });
      }
      heroScreen.innerHTML = renderEqLiveCover(true);
      bindEqParallax();
    } else {
      if (heroReadout) heroReadout.textContent = 'CH-02 · PIXELGAIA';
      if (heroOsdBadge) heroOsdBadge.textContent = 'CH-02 // GOD GAME 16-BIT';
      if (heroOsdCta) {
        heroOsdCta.hidden = false;
        heroOsdCta.textContent = 'VER DOSSIÊ ↓';
        heroOsdCta.onclick = () => document.getElementById('pixelgaia')?.scrollIntoView({ behavior: 'smooth' });
      }
      heroScreen.innerHTML = `<img src="/assets/pixelgaia/keyart.jpg" alt="PixelGaia — O tempo está nas suas mãos" class="crt-preview-img" />`;
    }
  };

  setHeroChannel('ch0', false);
  document.querySelectorAll<HTMLButtonElement>('[data-hero-ch]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = btn.dataset.heroCh as HeroChannel;
      if (ch && ch !== activeHeroCh) setHeroChannel(ch, true);
    });
  });

  // 5. Smooth Pointer-Damped Parallax on Entre Quadras 3-Layer Covers
  const parallaxStates = new WeakMap<HTMLElement, { tx: number; ty: number; cx: number; cy: number; running: boolean }>();
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function bindEqParallax(): void {
    if (reducedMotion) return;
    document.querySelectorAll<HTMLElement>('[data-eq-parallax]').forEach((el) => {
      if (parallaxStates.has(el)) return;
      const state = { tx: 0, ty: 0, cx: 0, cy: 0, running: false };
      parallaxStates.set(el, state);

      const step = () => {
        state.cx += (state.tx - state.cx) * 0.1;
        state.cy += (state.ty - state.cy) * 0.1;
        el.style.setProperty('--px', state.cx.toFixed(4));
        el.style.setProperty('--py', state.cy.toFixed(4));
        if (Math.hypot(state.tx - state.cx, state.ty - state.cy) > 0.002) {
          requestAnimationFrame(step);
        } else {
          state.running = false;
        }
      };

      el.addEventListener(
        'pointermove',
        (e) => {
          const r = el.getBoundingClientRect();
          if (!r.width || !r.height) return;
          state.tx = (e.clientX - r.left) / r.width - 0.5;
          state.ty = (e.clientY - r.top) / r.height - 0.5;
          if (!state.running) {
            state.running = true;
            requestAnimationFrame(step);
          }
        },
        { passive: true }
      );

      el.addEventListener('pointerleave', () => {
        state.tx = 0;
        state.ty = 0;
        if (!state.running) {
          state.running = true;
          requestAnimationFrame(step);
        }
      });
    });
  }
  bindEqParallax();

  // 6. Entre Quadras Camera / Map View Switcher
  const eqStage = document.getElementById('eqStage');
  const eqCapCode = document.getElementById('eqCapCode');
  const eqCapText = document.getElementById('eqCapText');
  const setEqView = (id: string) => {
    const view = ENTRE_QUADRAS.views.find((v) => v.id === id);
    if (!view || !eqStage) return;
    audioEngine.playClick();

    const liveCover = eqStage.querySelector<HTMLElement>('[data-eq-parallax]');
    liveCover?.classList.toggle('is-visible', Boolean(view.isLiveCover));
    eqStage.querySelectorAll<HTMLImageElement>('[data-eq-frame]').forEach((img) => {
      img.classList.toggle('is-visible', img.dataset.eqFrame === id);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-eq-view]').forEach((btn) => {
      const active = btn.dataset.eqView === id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (eqCapCode) eqCapCode.textContent = view.code;
    if (eqCapText) eqCapText.textContent = view.caption;
  };

  document.querySelectorAll<HTMLButtonElement>('[data-eq-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.eqView) setEqView(btn.dataset.eqView);
    });
  });

  // 7. PixelGaia Era Scrubber + Autoplay
  const pgStage = document.getElementById('pgStage');
  const pgCapCode = document.getElementById('pgCapCode');
  const pgCapText = document.getElementById('pgCapText');
  const pgAutoBtn = document.getElementById('pgAutoplay') as HTMLButtonElement | null;
  let pgEraIdx = 0;
  let pgAutoOn = !reducedMotion;
  let pgTimer: number | null = null;

  const setPgEra = (index: number, fromUser = false) => {
    pgEraIdx = ((index % PIXEL_GAIA.eras.length) + PIXEL_GAIA.eras.length) % PIXEL_GAIA.eras.length;
    const era = PIXEL_GAIA.eras[pgEraIdx];
    if (fromUser) audioEngine.playClick();

    pgStage?.querySelectorAll<HTMLImageElement>('[data-pg-frame]').forEach((img) => {
      img.classList.toggle('is-visible', img.dataset.pgFrame === era.id);
    });
    document.querySelectorAll<HTMLButtonElement>('[data-pg-era]').forEach((btn) => {
      const active = btn.dataset.pgEra === era.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    if (pgCapCode) pgCapCode.textContent = era.code;
    if (pgCapText) pgCapText.textContent = era.caption;
  };

  const resetPgAutoplay = () => {
    if (pgTimer !== null) {
      window.clearInterval(pgTimer);
      pgTimer = null;
    }
    if (pgAutoOn) {
      pgTimer = window.setInterval(() => setPgEra(pgEraIdx + 1, false), 4600);
    }
    if (pgAutoBtn) {
      pgAutoBtn.classList.toggle('is-on', pgAutoOn);
      pgAutoBtn.setAttribute('aria-pressed', String(pgAutoOn));
      pgAutoBtn.textContent = pgAutoOn ? '● AUTOPLAY' : '○ PAUSADO';
    }
  };
  resetPgAutoplay();

  document.querySelectorAll<HTMLButtonElement>('[data-pg-era]').forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      pgAutoOn = false;
      resetPgAutoplay();
      setPgEra(idx, true);
    });
  });

  pgAutoBtn?.addEventListener('click', () => {
    audioEngine.playClick();
    pgAutoOn = !pgAutoOn;
    resetPgAutoplay();
  });

  // 8. Dossier Feature Tabs (Entre Quadras & PixelGaia)
  document.querySelectorAll<HTMLButtonElement>('[data-tab-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.tabGroup;
      const tabId = btn.dataset.tabId;
      if (!group || !tabId) return;
      audioEngine.playClick();

      const tabs = group === 'eq' ? ENTRE_QUADRAS.tabs : PIXEL_GAIA.tabs;
      const panel = document.getElementById(group === 'eq' ? 'eqTabPanel' : 'pgTabPanel');
      const target = tabs.find((t) => t.id === tabId);
      if (!target || !panel) return;

      document.querySelectorAll<HTMLButtonElement>(`[data-tab-group="${group}"]`).forEach((b) => {
        const active = b.dataset.tabId === tabId;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      panel.innerHTML = renderTabPanel(target);
    });
  });

  // 9. Katode Cassette Deck & Live Oscilloscope
  const deckEl = document.getElementById('cassetteDeck');
  const deckStatus = document.getElementById('deckStatus');
  const trackCode = document.getElementById('trackCode');
  const trackTitle = document.getElementById('trackTitle');
  const trackSub = document.getElementById('trackSub');
  const tapePlay = document.getElementById('tapePlay');
  const tapePrev = document.getElementById('tapePrev');
  const tapeNext = document.getElementById('tapeNext');
  const scopeCanvas = document.getElementById('scopeCanvas') as HTMLCanvasElement | null;

  const syncDeckUi = () => {
    const playing = audioEngine.isTapePlaying();
    const tr = audioEngine.getTrack();
    deckEl?.classList.toggle('is-playing', playing);
    if (deckStatus) deckStatus.textContent = playing ? 'PLAYING' : 'STANDBY';
    if (trackCode) trackCode.textContent = tr.code;
    if (trackTitle) trackTitle.textContent = tr.title;
    if (trackSub) trackSub.textContent = tr.subtitle;
    if (tapePlay) tapePlay.textContent = playing ? '■ STOP TAPE' : '▶ PLAY TAPE';
  };

  tapePlay?.addEventListener('click', () => {
    audioEngine.toggleTape();
    syncDeckUi();
  });
  tapePrev?.addEventListener('click', () => {
    audioEngine.setTrack(audioEngine.getTrack().id - 1);
    syncDeckUi();
  });
  tapeNext?.addEventListener('click', () => {
    audioEngine.setTrack(audioEngine.getTrack().id + 1);
    syncDeckUi();
  });

  if (scopeCanvas) {
    const sctx = scopeCanvas.getContext('2d');
    const waveBuf = new Uint8Array(new ArrayBuffer(128));
    let phase = 0;

    const drawScope = () => {
      if (!sctx) return;
      const w = scopeCanvas.width;
      const h = scopeCanvas.height;
      sctx.clearRect(0, 0, w, h);

      // Center grid hairline
      sctx.strokeStyle = 'rgba(255,255,255,0.08)';
      sctx.lineWidth = 1;
      sctx.beginPath();
      sctx.moveTo(0, h / 2);
      sctx.lineTo(w, h / 2);
      sctx.stroke();

      const accent =
        document.documentElement.getAttribute('data-theme') === 'phosphor' ? '#1ee868' : '#ff5719';
      sctx.strokeStyle = accent;
      sctx.lineWidth = 2;
      sctx.beginPath();

      const live = audioEngine.getWaveformData(waveBuf);
      if (live) {
        const slice = w / waveBuf.length;
        for (let i = 0; i < waveBuf.length; i++) {
          const v = (waveBuf[i] - 128) / 128;
          const y = h / 2 + v * (h * 0.42);
          if (i === 0) sctx.moveTo(0, y);
          else sctx.lineTo(i * slice, y);
        }
      } else {
        phase += 0.04;
        for (let x = 0; x <= w; x += 4) {
          const y = h / 2 + Math.sin(x * 0.045 + phase) * 5.5 * Math.sin(x / w * Math.PI);
          if (x === 0) sctx.moveTo(x, y);
          else sctx.lineTo(x, y);
        }
      }
      sctx.stroke();
      if (!reducedMotion) requestAnimationFrame(drawScope);
    };
    drawScope();
  }

  // 10. Specular Tilt on Chrome K Emblem
  const chromeCard = document.getElementById('chromeCard');
  const chromeK = document.getElementById('chromeK');
  if (chromeCard && chromeK && !reducedMotion) {
    chromeCard.addEventListener('pointermove', (e) => {
      const r = chromeCard.getBoundingClientRect();
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      chromeK.style.transform = `rotateY(${(nx * 24).toFixed(1)}deg) rotateX(${(-ny * 20).toFixed(1)}deg) scale(1.04)`;
    });
    chromeCard.addEventListener('pointerleave', () => {
      chromeK.style.transform = '';
    });
  }

  // 11. Fullscreen CRT Game Modal ("Abrir no monitor CRT")
  const modal = document.getElementById('crtModal');
  const modalIframe = document.getElementById('crtModalIframe') as HTMLIFrameElement | null;
  const modalLabel = document.getElementById('crtModalLabel');
  const modalExtLink = document.getElementById('modalExtLink') as HTMLAnchorElement | null;
  const modalScanBtn = document.getElementById('modalScanBtn');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  const openCrtModal = (gameId: string) => {
    const game = gameId === 'pixelgaia' ? PIXEL_GAIA : ENTRE_QUADRAS;
    if (!modal || !modalIframe) return;
    audioEngine.playChannelSwitch();
    if (audioEngine.isTapePlaying()) {
      audioEngine.stopTape(true);
      syncDeckUi();
    }
    if (modalLabel) modalLabel.textContent = `${game.channel} // ${game.name}`;
    if (modalExtLink) modalExtLink.href = game.url;
    modalIframe.src = game.url;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  };

  const closeCrtModal = () => {
    if (!modal || !modalIframe || modal.hidden) return;
    audioEngine.playClick();
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
    window.setTimeout(() => {
      modal.hidden = true;
      modalIframe.src = 'about:blank';
    }, 240);
  };

  document.querySelectorAll<HTMLButtonElement>('[data-open-crt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.openCrt) openCrtModal(btn.dataset.openCrt);
    });
  });

  modalCloseBtn?.addEventListener('click', closeCrtModal);
  modalScanBtn?.addEventListener('click', () => {
    if (!modal || !modalScanBtn) return;
    audioEngine.playClick();
    const on = modal.classList.toggle('has-scanlines');
    modalScanBtn.textContent = on ? 'SCANLINES: ON' : 'SCANLINES: OFF';
  });

  // 12. Copy Email & Contact Form
  const copyBtn = document.getElementById('copyEmailBtn');
  copyBtn?.addEventListener('click', async () => {
    audioEngine.playClick();
    try {
      await navigator.clipboard.writeText(STUDIO_CONTACT.email);
      copyBtn.textContent = 'E-mail copiado ✓';
      window.setTimeout(() => {
        copyBtn.textContent = 'Copiar e-mail';
      }, 2400);
    } catch {
      copyBtn.textContent = STUDIO_CONTACT.email;
    }
  });

  const form = document.getElementById('contactForm') as HTMLFormElement | null;
  const formStatus = document.getElementById('formStatus');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    audioEngine.playClick();
    const fd = new FormData(form);
    const name = String(fd.get('name') || '').trim();
    const topic = String(fd.get('topic') || '').trim();
    const body = String(fd.get('body') || '').trim();
    const subject = `[Katode Studio] ${topic}`;
    const fullBody = `Olá Katode Studio,\n\n${body}\n\n— ${name}`;
    window.location.href = `mailto:${STUDIO_CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(fullBody)}`;
    if (formStatus) {
      formStatus.textContent = 'Cliente de e-mail acionado ✓';
    }
  });

  // 13. Keyboard Shortcuts ([1], [2], [M], [ESC])
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeCrtModal();
      return;
    }
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;

    if (e.key === '1') {
      setHeroChannel('ch1', true);
      document.getElementById('entrequadras')?.scrollIntoView({ behavior: 'smooth' });
    } else if (e.key === '2') {
      setHeroChannel('ch2', true);
      document.getElementById('pixelgaia')?.scrollIntoView({ behavior: 'smooth' });
    } else if (e.key.toLowerCase() === 'm') {
      const next = themes[(themes.indexOf(currentTheme) + 1) % themes.length];
      applyTheme(next, true);
    }
  });

  // 14. Scroll Reveal & Active Nav Section Spy
  const revealEls = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-revealed'));
  }

  const navLinks = document.querySelectorAll<HTMLAnchorElement>('[data-nav]');
  const sections = ['jogos', 'oficina', 'contato']
    .map((id) => document.getElementById(id))
    .filter((el): el is HTMLElement => Boolean(el));

  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((a) => a.classList.toggle('is-active', a.dataset.nav === id));
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }
}

init();
