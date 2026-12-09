'use client';

import { Button } from '@/components/ui/button';
import { Dialog, DialogOverlay, DialogPortal } from '@/components/ui/dialog';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Check, Clock, MessageCircle, Tag, X } from 'lucide-react';
import Link from 'next/link';
import { useState, useSyncExternalStore, type ReactNode } from 'react';

import {
  resolveBlackFridayPhase,
  subscribeBlackFridayPhase,
  type BlackFridayPhase,
} from '@/lib/black-friday-campaign';

const WHATSAPP_GRUPO =
  'https://chat.whatsapp.com/HLgqPApdx3e6C9qtJPHBu4?s=cl&p=i&mlu=4&ilr=4';

const HOTMART_PACOTAO = 'https://pay.hotmart.com/Q102640493L?bid=1761612398571';

const FROM_CENTS = 37070;
const TO_CENTS = 9790;
const SAVINGS_CENTS = FROM_CENTS - TO_CENTS;
const DISCOUNT_PERCENT = Math.round((SAVINGS_CENTS / FROM_CENTS) * 100);

const brl = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const formatBrl = (cents: number) => brl.format(cents / 100);

const INCLUDED = [
  'Dominando o Holyrics: Parte 1',
  'Dominando o Holyrics: Parte 2',
  'Curso de Capacitação de mídia e comunicação para igrejas',
  'Pack Fundos II (drive com mais de 150 backgrounds para projeção)',
  'Projeção Criativa (aula completa de como criar vídeos de fundos com letras personalizadas no Canva e como inserir no Holyrics)',
  'Identidade Visual Mensal (artes para rede social da igreja)',
  'Roteiro de Organização de culto e eventos (planilhas de escalas de equipes, planilha financeira pra eventos e mais)',
  'Fundos de Projeção (40 fundos para projeção)',
  'Materiais Criativos (arquivos digitais para mídia da igreja como modelo de crachá, PowerPoint, placa de recepção, vídeos de abertura...)',
  'Pacote Criativo (uma extensão dos Materiais Criativos com mais artes, vídeos e tutorial de como criar vídeos de abertura de culto, artes editáveis no Canva)',
] as const;

function previewPhase(): BlackFridayPhase | null {
  if (process.env.NODE_ENV !== 'development') return null;
  const param = new URLSearchParams(window.location.search).get('campanha');
  if (param === 'aviso' || param === 'venda' || param === 'off') return param;
  return null;
}

function getClientPhase(): BlackFridayPhase {
  return previewPhase() ?? resolveBlackFridayPhase();
}

const reais = Math.floor(TO_CENTS / 100).toString();
const cents = (TO_CENTS % 100).toString().padStart(2, '0');

function PriceAnchor() {
  return (
    <div className="space-y-3">
      {/* MELHORADO: Ancoragem de preço — o valor cheio aparece antes do preço final */}
      <p className="text-lg text-mist">
        <span className="line-through decoration-mist">
          De {formatBrl(FROM_CENTS)}
        </span>
        <span className="ml-2 font-mono text-xs tracking-[0.08em] text-paper uppercase">
          −{DISCOUNT_PERCENT}%
        </span>
      </p>
      <p className="flex items-baseline gap-1 text-lamp tabular-nums">
        <span className="text-2xl font-semibold">R$</span>
        <span className="text-6xl leading-none font-semibold tracking-[-0.04em] sm:text-7xl">
          {reais}
        </span>
        <span className="text-2xl font-semibold">,{cents}</span>
      </p>
      {/* MELHORADO: Ancoragem — a economia em reais reforça o percentual */}
      <p className="font-mono text-xs tracking-[0.08em] text-paper uppercase">
        {formatBrl(SAVINGS_CENTS)} a menos
      </p>
      <span aria-hidden="true" className="mt-1 block h-px w-16 bg-lamp" />
    </div>
  );
}

function CampaignDialog({
  open,
  onOpenChange,
  widthClass,
  title,
  description,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  widthClass: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay className="bg-ink/80" />
        <DialogPrimitive.Content
          className={`fixed top-[max(0.75rem,env(safe-area-inset-top))] right-0 left-0 z-50 mx-auto max-h-[calc(100dvh-max(0.75rem,env(safe-area-inset-top))-max(0.75rem,env(safe-area-inset-bottom)))] origin-center [scrollbar-width:thin] [scrollbar-color:var(--color-seam)_transparent] overflow-y-auto overscroll-contain rounded-card border border-seam bg-coal text-paper shadow-[0_24px_48px_-12px_rgb(0_0_0/0.55)] ease-out outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=closed]:duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=open]:duration-250 motion-reduce:animate-none ${widthClass}`}
        >
          <div className="pointer-events-none sticky top-0 z-10 h-0">
            <DialogPrimitive.Close className="pointer-events-auto absolute top-4 right-4 flex size-11 items-center justify-center rounded-full bg-iron text-paper transition-[background-color,transform] duration-[160ms] ease-out hover-fine:bg-seam focus-visible:ring-2 focus-visible:ring-lamp focus-visible:ring-offset-2 focus-visible:ring-offset-coal focus-visible:outline-none active:scale-[0.97]">
              <X className="size-4" strokeWidth={1.75} aria-hidden="true" />
              <span className="sr-only">Fechar</span>
            </DialogPrimitive.Close>
          </div>

          <div className="space-y-4 border-b border-seam p-6 pr-16 sm:p-10 sm:pr-20">
            <DialogPrimitive.Title className="max-w-[16ch] text-3xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance text-paper sm:text-4xl lg:text-5xl">
              {title}
            </DialogPrimitive.Title>
            <DialogPrimitive.Description className="max-w-[46ch] text-base leading-relaxed text-mist">
              {description}
            </DialogPrimitive.Description>
          </div>
          {children}
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}

/**
 * Dois cards da mesma campanha.
 * Até 18/10 o modal fica fechado. De 19/10 a 05/11 ele só leva ao grupo.
 * A partir de 06/11 o card vende o pacotão no link direto.
 * À meia-noite de 01/12 (America/Sao_Paulo) o card sai do ar.
 */
const BlackFridaySection = () => {
  const phase = useSyncExternalStore(
    subscribeBlackFridayPhase,
    getClientPhase,
    resolveBlackFridayPhase
  );
  const [open, setOpen] = useState(true);

  if (phase === 'off') return null;

  if (phase === 'aviso') {
    return (
      /* MELHORADO: FOMO na headline; reciprocidade e escassez na subheadline */
      <CampaignDialog
        open={open}
        onOpenChange={setOpen}
        widthClass="w-[min(calc(100%-1.5rem),36rem)]"
        title="Não fique de fora da Black"
        description="No dia 6 de novembro o pacotão abre por tempo limitado. Entre no grupo e receba o link antes de todo mundo."
      >
        <div className="flex flex-col gap-8 p-6 sm:p-10">
          {/* MELHORADO: Urgência — prazo visível da abertura */}
          <p className="font-mono text-xs tracking-[0.08em] text-lamp uppercase">
            Abre em 6 de novembro
          </p>
          {/* MELHORADO: Prova social + autoridade */}
          <p className="text-sm leading-relaxed text-paper">
            🔥 +2.100 alunos · nota 5,0
          </p>
          {/* SUGESTÃO: badge visual “Acesso antecipado” ao lado da prova social, para o grupo parecer um privilégio e não um anúncio. */}
          <PriceAnchor />
          <div className="space-y-4">
            {/* MELHORADO: Reciprocidade — três extras de quem entra agora */}
            <ul className="space-y-3">
              <li className="text-sm leading-relaxed text-paper">
                ✔️ Aviso no dia em que a oferta abrir
              </li>
              <li className="text-sm leading-relaxed text-paper">
                🎁 Link direto, antes da página pública
              </li>
              <li className="text-sm leading-relaxed text-paper">
                🚀 Pacotão completo por {formatBrl(TO_CENTS)}
              </li>
            </ul>
            <Button asChild size="lg" className="w-full">
              <Link
                href={WHATSAPP_GRUPO}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle strokeWidth={1.75} aria-hidden="true" />
                {/* MELHORADO: CTA em primeira pessoa, verbo de ação */}
                Quero meu acesso antecipado
              </Link>
            </Button>
            {/* MELHORADO: Urgência — linha curta sob o CTA */}
            <p className="text-sm leading-relaxed text-mist">
              ⏳ O link ainda não abre para todo mundo
            </p>
            {/* SUGESTÃO: contador regressivo até 6 de novembro (America/Sao_Paulo), no lugar da data estática, para a espera ficar concreta. */}
          </div>
        </div>
      </CampaignDialog>
    );
  }

  return (
    /* MELHORADO: FOMO na headline; subheadline no benefício do pacote */
    <CampaignDialog
      open={open}
      onOpenChange={setOpen}
      widthClass="w-[min(calc(100%-1.5rem),64rem)]"
      title="Não deixe sua equipe de fora"
      description="Todo o método da Sara para a mídia da igreja, num pagamento único e com acesso vitalício."
    >
      <div className="grid lg:grid-cols-[minmax(0,20rem)_1fr]">
        <div className="flex flex-col gap-8 border-b border-seam p-6 sm:p-10 lg:border-r lg:border-b-0">
          {/* MELHORADO: Prova social + autoridade */}
          <p className="text-sm leading-relaxed text-paper">
            🔥 +2.100 alunos · nota 5,0
          </p>
          {/* SUGESTÃO: mini badge “🔥 +2.100 alunos já estudaram com a Sara” acima do preço, com a nota 5,0 como selo ao lado. */}
          <PriceAnchor />
          <div className="space-y-4">
            {/* MELHORADO: Benefícios curtos — resultado, bônus e uso imediato */}
            <ul className="space-y-3">
              <li className="text-sm leading-relaxed text-paper">
                ✔️ Treine a equipe no seu ritmo, com acesso vitalício
              </li>
              <li className="text-sm leading-relaxed text-paper">
                🎁 Fundos, artes e roteiros prontos de bônus
              </li>
              <li className="text-sm leading-relaxed text-paper">
                🚀 Aplique no próximo culto, com acesso na hora
              </li>
            </ul>
            <Button asChild size="lg" className="w-full">
              <Link
                href={HOTMART_PACOTAO}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Tag strokeWidth={1.75} aria-hidden="true" />
                {/* MELHORADO: CTA — verbo de ação em primeira pessoa */}
                Quero garantir agora
              </Link>
            </Button>
            {/* MELHORADO: Urgência — prazo da campanha, sem data inventada */}
            <p className="flex items-center gap-2 text-sm text-mist">
              <Clock
                className="size-4 shrink-0 text-lamp"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              ⏳ Oferta de Black Friday por tempo limitado
            </p>
            {/* SUGESTÃO: trocar esta linha por “Oferta encerra em 23h 59min” só quando a data final da campanha estiver no código. */}
            {/* MELHORADO: Segurança — risco percebido cai antes do clique */}
            <p className="text-sm leading-relaxed text-mist">
              Compra 100% segura · Garantia de 7 dias
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 p-6 sm:p-10">
          <div className="space-y-3">
            {/* MELHORADO: Lista orientada ao que a equipe leva para o culto */}
            <h3 className="text-2xl leading-[1.05] font-semibold tracking-[-0.04em] text-balance text-paper">
              Tudo que a cabine precisa, num pacote
            </h3>
            <p className="max-w-[52ch] text-base leading-relaxed text-mist">
              Cursos, fundos e materiais prontos para a equipe usar no culto.
            </p>
          </div>
          <ul className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            {INCLUDED.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-iron">
                  <Check
                    className="size-4 text-lamp"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </span>
                <span className="text-sm leading-relaxed text-paper">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </CampaignDialog>
  );
};

export default BlackFridaySection;
