"use client";

import { useState, type KeyboardEvent } from "react";
import Link from "next/link";
import styles from "./product-landing.module.css";

const SANTA_HREF = "/secret-santa";
const SANTA_LABEL = "Join the Builder Day Secret Santa";
const SANTA_NOTE = "Live tonight at Supabase Builder Day Austin";

const fitNotes = {
  small: "Runs small. You’ll size up next time. The fabric was right.",
  true: "True to size. Shoulders a little snug. The fabric was right.",
  large: "Runs large. Shoulders had room. The fabric was right.",
} as const;

type Fit = keyof typeof fitNotes;
type Access = "gift" | "closet";

export function ProductLanding({ fontClass }: { fontClass: string }) {
  const [access, setAccess] = useState<Access>("gift");
  const [fit, setFit] = useState<Fit>("true");

  function onTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const next: Access = access === "gift" ? "closet" : "gift";
    setAccess(next);
    document.getElementById(next === "gift" ? "tab-gift" : "tab-closet")?.focus();
  }

  return (
    <div id="top" className={`${styles.root} ${fontClass}`}>
      <a className={styles.skip} href="#content">
        Skip to content
      </a>
      <header className={styles.nav}>
        <div className={`${styles.wrap} ${styles.navInner}`}>
          <a className={styles.wordmark} href="#top">
            4me
          </a>
        </div>
      </header>

      <main id="content">
        <section className={styles.hero} aria-labelledby="hero-title">
          <div className={`${styles.wrap} ${styles.heroGrid}`}>
            <div className={styles.heroCopy}>
              <h1 id="hero-title">
                <span>Know your size</span>
                <span>and how it’ll feel,</span>
                <span>at any brand.</span>
              </h1>
              <p className={styles.lede}>
                Learned from the clothes you already own and love.
              </p>
              <div className={styles.actions}>
                <Link className={styles.btn} href={SANTA_HREF}>
                  {SANTA_LABEL}
                  <span className={styles.gift} aria-hidden="true">
                    🎁
                  </span>
                </Link>
                <a className={styles.textLink} href="#how">
                  How it works
                </a>
              </div>
              <p className={styles.ctaNote}>{SANTA_NOTE}</p>
            </div>

            <article
              className={`${styles.card} ${styles.rise}`}
              aria-label="Sample verdict for an oxford shirt at a new brand"
            >
              <p className={styles.kicker}>From a product link</p>
              <p className={styles.garment}>Oxford shirt</p>
              <p className={styles.meta}>A brand you haven’t worn</p>
              <div className={styles.verdict}>
                <p className={styles.kicker}>Your size</p>
                <p className={styles.size}>M</p>
                <ul className={styles.calls}>
                  <li>True to fit</li>
                  <li>You’ll love the fabric</li>
                  <li>Snug in the shoulders</li>
                  <li>Pairs well with 3 pants in your closet.</li>
                </ul>
              </div>
              <div className={styles.specs}>
                <p className={styles.kicker}>From the product</p>
                <dl className={styles.rows}>
                  <div>
                    <dt>Chest</dt>
                    <dd>
                      <span className={styles.measure}>
                        <span>106 cm</span>
                        <span className={styles.dim}>41.7 in</span>
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt>Shoulder</dt>
                    <dd>
                      <span className={styles.measure}>
                        <span>45 cm</span>
                        <span className={styles.dim}>17.7 in</span>
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt>Length</dt>
                    <dd>
                      <span className={styles.measure}>
                        <span>75 cm</span>
                        <span className={styles.dim}>29.5 in</span>
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt>Cloth</dt>
                    <dd>Cotton oxford</dd>
                  </div>
                  <div>
                    <dt>Care</dt>
                    <dd>Machine wash cold</dd>
                  </div>
                  <div>
                    <dt>Color</dt>
                    <dd>White</dd>
                  </div>
                </dl>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.section} id="how">
          <div className={styles.wrap}>
            <h2>It starts with what you already wear.</h2>
            <ol className={styles.steps}>
              <li>
                <span className={styles.num}>01</span>
                <h3>Paste what you own</h3>
                <p>
                  A product link or a screenshot, and the size you wear. 4me
                  identifies the garment.
                </p>
              </li>
              <li>
                <span className={styles.num}>02</span>
                <h3>Save both sides</h3>
                <p>
                  Centimeters and inches, materials, wash, and color. How it
                  feels, how often you wear it, and a note on what you like.
                </p>
              </li>
              <li>
                <span className={styles.num}>03</span>
                <h3>Ask at any brand</h3>
                <p>
                  Your size, and whether you’ll enjoy it, at a brand you’ve
                  never worn.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className={`${styles.section} ${styles.tight}`} id="pieces">
          <div className={styles.wrap}>
            <div className={styles.spread}>
              <h2>There’s two sides to every garment.</h2>
              <p className={styles.prose}>
                Measurements, materials, and wash. And how it actually is to
                wear. Your profile is built from both.
              </p>
            </div>
            <article
              className={styles.sheet}
              aria-label="A saved navy wool coat, specs and how it wears"
            >
              <div className={styles.sheetH}>
                <p className={styles.kicker}>In your closet</p>
                <div className={styles.nameRow}>
                  <p className={styles.garment}>Navy wool coat</p>
                  <span className={`${styles.swatch} ${styles.swatchNavy}`} aria-hidden="true" />
                </div>
                <p className={styles.meta}>The size you own is medium</p>
              </div>
              <div className={styles.sheetBody}>
                <div className={styles.col}>
                  <p className={styles.kicker}>Specs</p>
                  <dl className={styles.rows}>
                    <div>
                      <dt>Chest</dt>
                      <dd>
                        <span className={styles.measure}>
                          <span>112 cm</span>
                          <span className={styles.dim}>44.1 in</span>
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt>Shoulder</dt>
                      <dd>
                        <span className={styles.measure}>
                          <span>47 cm</span>
                          <span className={styles.dim}>18.5 in</span>
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt>Length</dt>
                      <dd>
                        <span className={styles.measure}>
                          <span>110 cm</span>
                          <span className={styles.dim}>43.3 in</span>
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt>Sleeve</dt>
                      <dd>
                        <span className={styles.measure}>
                          <span>63 cm</span>
                          <span className={styles.dim}>24.8 in</span>
                        </span>
                      </dd>
                    </div>
                    <div>
                      <dt>Cloth</dt>
                      <dd>Wool 90%, cashmere 10%</dd>
                    </div>
                    <div>
                      <dt>Care</dt>
                      <dd>Dry clean</dd>
                    </div>
                    <div>
                      <dt>Color</dt>
                      <dd>Navy</dd>
                    </div>
                  </dl>
                </div>
                <div className={styles.col}>
                  <p className={styles.kicker}>On you</p>
                  <dl className={styles.rows}>
                    <div>
                      <dt>Feel</dt>
                      <dd>Soft, with structure</dd>
                    </div>
                    <div>
                      <dt>Enjoy it</dt>
                      <dd>You love wearing it</dd>
                    </div>
                    <div>
                      <dt>How often</dt>
                      <dd>Most weeks</dd>
                    </div>
                    <div>
                      <dt>Note</dt>
                      <dd>Love the weight. The collar itches by evening.</dd>
                    </div>
                  </dl>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className={styles.section} id="friends">
          <div className={`${styles.wrap} ${styles.friendsGrid}`}>
            <div className={styles.copy}>
              <h2>Shop for friends with confidence.</h2>
              <p className={styles.prose}>
                Gift Access: they paste any link and learn if it fits and if
                you’ll enjoy it. Your clothes stay hidden. Closet Access: they
                can browse the closet, with your notes and measurements. No
                access: they see nothing.
              </p>
              <div
                className={styles.tabs}
                role="tablist"
                aria-label="What a friend can see"
                onKeyDown={onTabKeyDown}
              >
                <button
                  type="button"
                  role="tab"
                  id="tab-gift"
                  aria-controls="panel-gift"
                  aria-selected={access === "gift"}
                  tabIndex={access === "gift" ? 0 : -1}
                  onClick={() => setAccess("gift")}
                >
                  Gift Access
                </button>
                <button
                  type="button"
                  role="tab"
                  id="tab-closet"
                  aria-controls="panel-closet"
                  aria-selected={access === "closet"}
                  tabIndex={access === "closet" ? 0 : -1}
                  onClick={() => setAccess("closet")}
                >
                  Closet Access
                </button>
              </div>
            </div>

            <article
              className={styles.card}
              role="tabpanel"
              id="panel-gift"
              aria-labelledby="tab-gift"
              hidden={access !== "gift"}
            >
              <p className={styles.kicker}>Jordan pasted a link</p>
              <div className={styles.nameRow}>
                <p className={styles.garment}>Linen camp shirt</p>
                <span className={`${styles.swatch} ${styles.swatchSand}`} aria-hidden="true" />
              </div>
              <div className={styles.verdict}>
                <p className={styles.result}>Fits</p>
                <p className={styles.resultSub}>You’ll enjoy it</p>
              </div>
              <div className={styles.qualm}>
                <span className={styles.kicker}>Qualm</span>
                <span>Hates stiff collars</span>
              </div>
              <p className={styles.footnote}>The closet stays hidden.</p>
            </article>

            <article
              className={styles.card}
              role="tabpanel"
              id="panel-closet"
              aria-labelledby="tab-closet"
              hidden={access !== "closet"}
            >
              <p className={styles.kicker}>Jordan, with Closet Access</p>
              <p className={styles.garment}>Your closet</p>
              <ul className={styles.closet}>
                <li>
                  <div className={styles.closetTop}>
                    <span>Navy wool coat</span>
                    <span className={styles.sz}>M</span>
                  </div>
                  <p>Loves the weight. The collar can itch.</p>
                </li>
                <li>
                  <div className={styles.closetTop}>
                    <span>Chambray shirt</span>
                    <span className={styles.sz}>M</span>
                  </div>
                  <p>True to size. Worn weekly.</p>
                </li>
                <li>
                  <div className={styles.closetTop}>
                    <span>Black knit</span>
                    <span className={styles.sz}>S</span>
                  </div>
                  <p>Soft. Size down next time.</p>
                </li>
              </ul>
              <p className={styles.footnote}>Notes and specs are included.</p>
            </article>
          </div>
        </section>

        <section className={`${styles.section} ${styles.tight}`} id="learns">
          <div className={`${styles.wrap} ${styles.learnGrid}`}>
            <div>
              <h2>Smarter with every purchase.</h2>
              <p className={styles.prose}>
                Say how it actually fit and felt. As many times as you want.
                Recent corrections count most.
              </p>
            </div>
            <article className={styles.card} aria-label="Fit corrections for a merino crewneck">
              <div className={styles.logTop}>
                <p className={styles.garment}>Merino crewneck</p>
                <p className={styles.kicker}>Today</p>
              </div>
              <fieldset className={styles.fitField}>
                <legend>How did it fit?</legend>
                <div className={styles.fit}>
                  {(
                    [
                      ["small", "Runs small"],
                      ["true", "True to size"],
                      ["large", "Runs large"],
                    ] as const
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={fit === value}
                      onClick={() => setFit(value)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <p className={styles.logNote} aria-live="polite">
                {fitNotes[fit]}
              </p>
              <div className={styles.logPast}>
                <div className={styles.logTop}>
                  <p className={styles.who}>Earlier</p>
                  <p className={styles.kicker}>3 weeks ago</p>
                </div>
                <p>Before it arrived, you expected it to run small.</p>
              </div>
              <p className={styles.footnote}>The latest note outweighs the older one.</p>
            </article>
          </div>
        </section>

        <section className={styles.close} id="open" aria-labelledby="close-title">
          <div className={`${styles.wrap} ${styles.closeInner}`}>
            <h2 id="close-title">
              Know your size
              <br />
              and how it’ll feel.
            </h2>
            <p className={styles.sub}>At any brand.</p>
            <Link className={styles.btn} href={SANTA_HREF}>
              {SANTA_LABEL}
              <span className={styles.gift} aria-hidden="true">
                🎁
              </span>
            </Link>
            <p className={styles.ctaNote}>{SANTA_NOTE}</p>
            <footer className={styles.foot}>
              <p className={styles.footName}>4me</p>
              <p className={styles.footMeta}>
                Auth, database, and storage on Supabase. Privacy is enforced in
                the database.
              </p>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
