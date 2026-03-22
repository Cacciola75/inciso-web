export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-zinc-900">
      <section className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-20 md:px-10">
        <div className="max-w-3xl">
          <p className="mb-6 text-sm uppercase tracking-[0.3em] text-zinc-500">
            Inciso
          </p>

          <h1 className="text-5xl font-semibold leading-tight tracking-tight md:text-7xl">
            Non si pubblica.
            <br />
            Si incide.
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-zinc-600 md:text-xl">
            Un luogo per scrittori e lettori che cercano presenza, cura e
            traccia. Non rumore. Non corsa. Non contenuti gettati nel vuoto.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#lettori"
              className="rounded-full bg-zinc-900 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-zinc-700"
            >
              Entra come lettore
            </a>
            <a
              href="#autori"
              className="rounded-full border border-zinc-300 px-6 py-3 text-center text-sm font-medium text-zinc-900 transition hover:border-zinc-500"
            >
              Entra come autore
            </a>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-3 md:px-10">
          <div>
            <h2 className="text-xl font-semibold">Qui ogni testo ha un peso</h2>
            <p className="mt-3 leading-7 text-zinc-600">
              Ogni pubblicazione nasce per restare, non per scorrere via in un
              feed senza memoria.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Qui ogni lettore è una presenza
            </h2>
            <p className="mt-3 leading-7 text-zinc-600">
              Leggere non è consumare. È entrare, fermarsi, scegliere di
              portare con sé una voce.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-semibold">
              Qui ogni autore lascia una traccia
            </h2>
            <p className="mt-3 leading-7 text-zinc-600">
              Ogni inciso è un gesto, una firma, una presenza affidata al tempo.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-zinc-200 bg-stone-50">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
            Prima soglia
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
            Inciso sta nascendo.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600">
            Questa è la prima forma visibile del progetto. Da qui costruiremo la
            home completa, le vetrine autori, gli incisi, i legami, il forum e
            il blog.
          </p>
        </div>
      </section>
      <section className="border-t border-zinc-200 bg-white">
  <div className="mx-auto max-w-4xl px-6 py-24 md:px-10">
    <div className="space-y-6 text-lg leading-8 text-zinc-700">
      <p className="text-2xl font-semibold text-zinc-900">
        Non è una piattaforma.<br />È un luogo che trattiene.
      </p>

      <p>Non nasce per riempire spazi. Nasce per lasciare segni.</p>

      <p>
        Qui non esiste il tempo veloce delle pubblicazioni. Esiste il tempo lento
        della presenza.
      </p>

      <p>
        Scrivere non è produrre.<br />
        È incidere.
      </p>

      <p>
        Leggere non è consumare.<br />
        È restare.
      </p>

      <p>
        Ogni testo che entra qui non viene caricato. Viene affidato.
      </p>

      <p>
        Ogni lettore che entra non scorre. Si ferma.
      </p>

      <p>
        Inciso non cerca numeri. Cerca tracce.
      </p>

      <p>
        Non cerca visibilità. Cerca verità.
      </p>

      <p className="text-xl font-medium text-zinc-900">
        E chi entra lo capisce subito: qui non si passa. Qui si lascia qualcosa.
      </p>
    </div>
  </div>
</section>
<section className="border-t border-zinc-200 bg-stone-50">
  <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
        Cosa troverai qui
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 md:text-5xl">
        Un luogo per scrivere, leggere e restare.
      </h2>
      <p className="mt-6 text-lg leading-8 text-zinc-600">
        Inciso prenderà forma come una casa abitabile: testi da leggere con
        calma, autori da incontrare, legami da scegliere, spazi di confronto da
        vivere senza rumore.
      </p>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Incisi
        </p>
        <h3 className="mt-4 text-2xl font-semibold text-zinc-900">
          Testi che restano
        </h3>
        <p className="mt-4 leading-7 text-zinc-600">
          Racconti, pagine, frammenti e opere affidate al tempo, leggibili online
          o in PDF, con un’identità precisa e una forma curata.
        </p>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Autori
        </p>
        <h3 className="mt-4 text-2xl font-semibold text-zinc-900">
          Presenze, non profili
        </h3>
        <p className="mt-4 leading-7 text-zinc-600">
          Ogni autore avrà una propria stanza, una voce, una biblioteca, una
          traccia leggibile nel tempo.
        </p>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Legami
        </p>
        <h3 className="mt-4 text-2xl font-semibold text-zinc-900">
          Relazioni scelte
        </h3>
        <p className="mt-4 leading-7 text-zinc-600">
          Qui non si invade. Si chiede accesso, si attende una risposta, si crea
          una relazione che abbia un peso.
        </p>
      </div>

      <div className="rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.2em] text-zinc-500">
          Comunità
        </p>
        <h3 className="mt-4 text-2xl font-semibold text-zinc-900">
          Forum e blog
        </h3>
        <p className="mt-4 leading-7 text-zinc-600">
          Uno spazio per parlare di scrittura, di lettura e di arte senza fretta,
          con un blog editoriale e un forum che sappia essere casa.
        </p>
      </div>
    </div>
  </div>
</section>
<section className="border-t border-zinc-200 bg-white">
  <div className="mx-auto max-w-6xl px-6 py-24 md:px-10">
    <div className="max-w-3xl">
      <p className="text-sm uppercase tracking-[0.25em] text-zinc-500">
        Prime presenze
      </p>
      <h2 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-900 md:text-5xl">
        Alcuni autori che abiteranno Inciso
      </h2>
      <p className="mt-6 text-lg leading-8 text-zinc-600">
        Non profili. Non numeri. Persone. Voci. Tracce.
      </p>
    </div>

    <div className="mt-14 grid gap-6 md:grid-cols-3">
      
      <div className="rounded-3xl border border-zinc-200 p-8 transition hover:shadow-md">
        <h3 className="text-xl font-semibold text-zinc-900">F. Cacciola</h3>
        <p className="mt-3 text-sm text-zinc-500">Scrittura narrativa</p>
        <p className="mt-4 leading-7 text-zinc-600">
          Racconti che attraversano memoria, tempo e presenza. Una scrittura che
          non cerca effetto, ma verità.
        </p>
      </div>

      <div className="rounded-3xl border border-zinc-200 p-8 transition hover:shadow-md">
        <h3 className="text-xl font-semibold text-zinc-900">Nome Autore</h3>
        <p className="mt-3 text-sm text-zinc-500">Poesia</p>
        <p className="mt-4 leading-7 text-zinc-600">
          Versi essenziali, capaci di trattenere immagini e lasciare spazio al
          silenzio.
        </p>
      </div>

      <div className="rounded-3xl border border-zinc-200 p-8 transition hover:shadow-md">
        <h3 className="text-xl font-semibold text-zinc-900">Nome Autore</h3>
        <p className="mt-3 text-sm text-zinc-500">Saggio breve</p>
        <p className="mt-4 leading-7 text-zinc-600">
          Pensiero, analisi e osservazione: una scrittura che non spiega, ma
          apre.
        </p>
      </div>

    </div>
  </div>
</section>
    </main>
  );
}