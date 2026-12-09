const modules = [
  {
    title: 'Primeiros passos',
    description:
      'Criando novas músicas, inserindo novos temas, adicionando vídeos e imagens, utilizando Powerpoint e apresentação de anúncios.',
    topics: ['Músicas', 'Temas', 'Vídeos e imagens', 'Powerpoint', 'Anúncios'],
  },
  {
    title: 'Evoluindo',
    description:
      'Como inserir novas fontes, utilizar temas com letras personalizadas, criar cronograma do culto nas mídias e configurar tv de retorno via rede.',
    topics: ['Fontes', 'Letras personalizadas', 'Cronograma', 'TV de retorno'],
  },
  {
    title: 'Avançado',
    description:
      'Bíblia e letras no aplicativo, músicas bilíngue, automação com luz, live (vMix) e mesa digital (Behringer ou Soundcraft).',
    topics: [
      'Bíblia no app',
      'Bilíngue',
      'Automação',
      'Live com vMix',
      'Mesa digital',
    ],
  },
];

/**
 * Trilha do curso. A linha lateral se preenche com o scroll
 * (animation-timeline), sem JS. Motivo: o progresso na página espelha
 * o progresso do aluno. Sem suporte, a linha já aparece completa.
 */
const CourseTrail = () => {
  return (
    <section
      id="trilha"
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 2xl:max-w-[1440px]"
    >
      <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <p className="label-mono text-lamp">Conteúdo do curso</p>
          <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-paper md:text-5xl">
            O que você vai aprender no Combo da Projeção?
          </h2>
          <p className="max-w-[46ch] text-base leading-relaxed text-mist">
            Um método passo a passo, completo e prático para você dominar
            todas as funcionalidades do Holyrics e transformar a mídia da sua
            igreja.
          </p>
        </div>

        <ol className="course-trail relative space-y-14 pl-10 md:pl-14">
          <span
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] w-px bg-seam"
          />
          <span
            aria-hidden="true"
            className="trail-fill absolute top-2 bottom-2 left-[7px] w-px origin-top bg-lamp"
          />

          {modules.map((module, index) => (
            <li key={module.title} className="relative">
              <span
                aria-hidden="true"
                className="trail-node absolute top-2 -left-10 size-4 rounded-full border-2 border-lamp bg-ink md:-left-14"
              />
              <div className="grid grid-cols-[auto_1fr] items-start gap-5 md:gap-8">
                <span
                  aria-hidden="true"
                  className="text-6xl leading-none font-semibold tracking-[-0.06em] text-seam tabular-nums md:text-8xl"
                >
                  {index + 1}
                </span>
                <div className="space-y-4 pt-1">
                  <h3 className="text-2xl font-semibold tracking-tight text-paper md:text-3xl">
                    {module.title}
                  </h3>
                  <p className="text-base leading-relaxed text-mist">
                    {module.description}
                  </p>
                  <ul className="flex flex-wrap gap-2 pt-1">
                    {module.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded-full border border-seam px-3 py-1 text-xs font-medium text-mist"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default CourseTrail;
