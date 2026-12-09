import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const items = [
  {
    src: '/kit-midia-produtos/switch-24.png',
    alt: 'Switch de rede para a estrutura de mídia',
    className: 'left-[2%] top-[14%] w-[44%] rotate-[-7deg]',
  },
  {
    src: '/kit-midia-produtos/deco-m4.png',
    alt: 'Decodificador de vídeo para telas de apoio',
    className: 'left-[30%] top-[2%] w-[46%] rotate-[3deg]',
  },
  {
    src: '/kit-midia-produtos/tv-box.png',
    alt: 'TV Box para TV de retorno',
    className: 'right-[2%] top-[34%] w-[42%] rotate-[8deg]',
  },
];

/**
 * Faixa do Kit Mídia Igreja. Os três produtos ficam parados,
 * compostos pela rotação. O leitor olha o equipamento, não o deslocamento.
 */
const KitBand = () => {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 md:py-24 2xl:max-w-[1440px]">
      <div className="grid overflow-hidden rounded-card border border-seam bg-iron lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col justify-center gap-6 p-6 sm:p-10 lg:p-14">
          <p className="label-mono text-lamp">Novo</p>
          <h2 className="text-4xl leading-[1.05] font-semibold tracking-[-0.04em] text-paper md:text-5xl">
            Kit Mídia Igreja
          </h2>
          <p className="max-w-[46ch] text-base leading-relaxed text-mist">
            Curadoria de equipamentos reais para rede, vídeo, retorno,
            automação e cenografia, organizada por prioridade para comprar sem
            errar a ordem.
          </p>
          <div>
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link
                href="/kit-midia-igreja"
                aria-label="Acessar Kit Mídia Igreja"
              >
                Acessar
                <ArrowRight strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="relative min-h-80 overflow-hidden bg-coal sm:min-h-96">
          {items.map((item) => (
            <div
              key={item.src}
              className={`absolute aspect-square ${item.className}`}
            >
              <div className="relative size-full overflow-hidden rounded-xl border border-seam bg-paper">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 1024px) 240px, 40vw"
                  className="object-contain p-3"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default KitBand;
