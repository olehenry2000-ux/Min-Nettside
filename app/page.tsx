"use client";
export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        {/* Topp-linje */}
        <div className="flex items-center justify-between">
          <div className="text-lg font-semibold">Min Nettside</div>

          <div className="flex gap-6 text-sm text-white/80">
            <a href="#tjenester" className="hover:text-white">
              Tjenester
            </a>
            <a href="#om" className="hover:text-white">
              Om
            </a>
            <a href="#kontakt" className="hover:text-white">
              Kontakt
            </a>
          </div>
        </div>

        {/* Hero */}
        <div className="mt-20 grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-5xl font-bold leading-tight">
              En enkel, proff nettside — bygget med koding.
            </h1>

            <p className="mt-5 text-lg text-white/80">
              Dette er startsiden din. Nå kan vi bygge videre med seksjoner,
              bilder, tjenester og kontaktskjema.
            </p>

            <div className="mt-8 flex gap-3">
              <a
                href="#kontakt"
                className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-90"
              >
                Kontakt meg
              </a>

              <a
                href="#tjenester"
                className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Se tjenester
              </a>
            </div>
          </div>

          {/* Kort til høyre */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <div className="text-sm font-semibold text-white/80">Hurtig-info</div>

            <div className="mt-4 space-y-3 text-sm text-white/80">
              <div className="flex items-center justify-between">
                <span>Status</span>
                <span className="text-white">Live lokalt ✅</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Stack</span>
                <span className="text-white">Next.js + Tailwind</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Neste</span>
                <span className="text-white">Legg inn seksjoner</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tjenester */}
        <section id="tjenester" className="mt-24">
          <h2 className="text-2xl font-bold">Tjenester</h2>
          <p className="mt-3 text-white/80">
            Her er tre eksempler. Vi kan bytte tekst etterpå.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-semibold text-white/80">Tjeneste 1</div>
              <h3 className="mt-2 text-xl font-bold">Konsultasjon</h3>
              <p className="mt-3 text-sm text-white/80">
                Kort forklaring på hva du tilbyr og hva kunden får.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-semibold text-white/80">Tjeneste 2</div>
              <h3 className="mt-2 text-xl font-bold">Behandling</h3>
              <p className="mt-3 text-sm text-white/80">
                Beskriv en populær tjeneste med en enkel, tydelig setning.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="text-sm font-semibold text-white/80">Tjeneste 3</div>
              <h3 className="mt-2 text-xl font-bold">Oppfølging</h3>
              <p className="mt-3 text-sm text-white/80">
                Si hva som skjer etterpå (resultat, kontroll, plan).
              </p>
            </div>
          </div>
        </section>

        {/* Om */}
        <section id="om" className="mt-16">
          <h2 className="text-2xl font-bold">Om</h2>
          <p className="mt-3 text-white/80">
            Her skriver du kort om deg/bedriften.
          </p>
        </section>

        {/* Kontakt */}
        <section id="kontakt" className="mt-16">
  <h2 className="text-2xl font-bold">Kontakt</h2>
  <p className="mt-3 text-white/80">
    Send en melding, så svarer jeg så fort jeg kan.
  </p>
  <form
  action="https://formspree.io/f/xjgegzdb"
  method="POST"
  className="mt-8 grid gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 md:grid-cols-2">
    <div className="grid gap-2">
      <label className="text-sm text-white/80">Navn</label>
<input
  name="name"
  type="text"

        placeholder="Ditt navn"
        className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30"
      />
    </div>

    <div className="grid gap-2">
      <label className="text-sm text-white/80">E-post</label>
<input
  name="email"
  type="email"

        placeholder="din@epost.no"
        className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30"
      />
    </div>

    <div className="grid gap-2 md:col-span-2">
      <label className="text-sm text-white/80">Melding</label>
      <textarea
  name="message"

        placeholder="Skriv en kort melding…"
        rows={5}
        className="rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-white/30"
      />
    </div>
    <div className="flex items-center justify-between gap-4 md:col-span-2">
      <p className="text-xs text-white/60">
        (Dette er bare UI foreløpig — neste steg kan være å sende e-post.)
      </p>
<button
  type="submit"
  className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black hover:opacity-90"
>
  Send melding
</button>

    </div>
  </form>
</section>
      </div>
    </main>
  );
}
