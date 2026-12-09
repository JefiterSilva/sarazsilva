const quiet = [
  {
    value: '5.0',
    title: 'Avaliação',
    detail: 'Nota dada pelos alunos',
  },
  {
    value: 'Vitalício',
    title: 'Acesso',
    detail: 'Sem prazo para assistir',
  },
  {
    value: '7 dias',
    title: 'Garantia',
    detail: 'Devolvemos 100% do valor',
  },
];

const Stats = () => {
  return (
    <section
      aria-label="Resultados da Sara"
      className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-28 2xl:max-w-[1440px]"
    >
      <div className="grid items-end gap-12 lg:grid-cols-[1.35fr_0.75fr] lg:gap-20">
        <div>
          <p className="text-[clamp(4.75rem,14vw,9.5rem)] leading-[0.84] font-semibold tracking-[-0.06em] text-lamp tabular-nums">
            +2100
          </p>
          <p className="mt-4 text-base font-semibold text-paper">Alunos</p>
          <p className="mt-1 max-w-[24ch] text-sm text-mist">
            Já estudaram com a Sara
          </p>
        </div>

        <ul className="grid gap-8 border-t border-seam pt-8 sm:grid-cols-3 lg:grid-cols-1 lg:gap-10 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
          {quiet.map((item) => (
            <li key={item.title}>
              <p className="text-3xl leading-none font-semibold tracking-[-0.04em] text-paper tabular-nums sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-3 text-sm font-semibold text-paper">
                {item.title}
              </p>
              <p className="mt-1 text-sm text-mist">{item.detail}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default Stats;
