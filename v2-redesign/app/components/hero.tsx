import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const Hero = () => {
  return (
    <section id="sobre" className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-beam"
      />

      <div className="mx-auto grid w-full max-w-7xl content-start gap-x-16 gap-y-12 px-4 pt-12 pb-16 sm:px-6 lg:min-h-[calc(100dvh-8.5rem)] lg:grid-cols-[1.35fr_0.65fr] lg:pt-16 lg:pb-20 2xl:max-w-[1440px]">
        <div className="hero-enter lg:col-span-2">
          <p className="label-mono text-lamp">
            Aulas gravadas, acesso vitalício
          </p>
          <h1 className="mt-5 max-w-[12em] text-[clamp(2.75rem,6.4vw,5.5rem)] leading-[0.94] font-semibold tracking-[-0.045em] text-balance text-paper">
            Aprenda projeção de igreja do zero ao profissional
          </h1>
        </div>

        <div className="max-w-[46ch] space-y-8">
          <p className="text-lg leading-relaxed text-mist">
            Domine o Holyrics, crie artes incríveis e torne a comunicação da
            sua igreja mais relevante.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="#combo-projecao">
                Quero ser aluno
                <ArrowRight strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="w-full sm:w-auto"
            >
              <Link href="/combo-projecao">Ver conteúdo completo</Link>
            </Button>
          </div>
        </div>

        <figure className="relative w-full">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 translate-x-3 translate-y-3 rounded-card border border-lamp/50"
          />
          <div className="relative aspect-[4/5] w-full animate-photo-reveal overflow-hidden rounded-card border border-seam bg-coal motion-reduce:animate-none sm:aspect-[16/10] lg:aspect-[4/5]">
            <Image
              src="/perfil2.jpg"
              alt="Sara Silva"
              fill
              priority
              sizes="(min-width: 1024px) 32vw, 92vw"
              className="object-cover object-[50%_20%] lg:object-top"
            />
          </div>
          <figcaption className="mt-4 flex items-baseline justify-between gap-4">
            <span className="text-base font-semibold text-paper">
              Sara Silva
            </span>
            <span className="text-sm text-mist">Especialista em Projeção</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
