import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useAncoo } from '../context/AncooContext';
import {
  CRAFT_STEPS,
  ORIGIN_MELANGEUR_IMAGE,
  ORIGIN_TERROIRS,
  PRODUCTS,
} from '../data/ancooData';
import { OriginTerroir } from '../types';

const ORIGIN_KEYS: OriginTerroir['id'][] = ['ecuador', 'madagascar', 'peru'];

export const OriginCraftPage: React.FC = () => {
  const { lang, t, navigate, previousRoute, openProductDetail } = useAncoo();
  const [selectedOrigin, setSelectedOrigin] = useState<OriginTerroir['id']>('ecuador');

  const terroir = ORIGIN_TERROIRS[selectedOrigin];

  const handleOpenOriginProduct = () => {
    const productMap: Record<OriginTerroir['id'], string> = {
      ecuador: 'no-01',
      madagascar: 'no-02',
      peru: 'no-04',
    };
    const prod = PRODUCTS.find((p) => p.id === productMap[selectedOrigin]);
    if (prod) {
      openProductDetail(prod);
    } else {
      navigate('products');
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-8 pb-10">
      {/* Page Header & Back Nav */}
      <header className="pt-4 pb-6">
        <div className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={() => navigate(previousRoute === 'origin' ? 'products' : previousRoute)}
            className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:text-primary-container transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">arrow_back</span>
            <span>{lang === 'zh' ? '返回' : 'Back'}</span>
          </button>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container/50 text-on-secondary-container">
            <span className="w-1.5 h-1.5 rounded-full bg-primary-container" />
            <span className="text-[10px] font-semibold tracking-wider uppercase">
              ORIGIN &amp; CRAFT · 溯源与慢工 · ISSUE NO. 06
            </span>
          </div>
        </div>

        <h1 className="font-headline text-[28px] md:text-[36px] text-primary tracking-tight font-medium leading-tight">
          {lang === 'zh'
            ? '每一块巧克力的慢工旅程'
            : 'The Slow Journey from Forest Canopy to Melt'}
        </h1>
        <p className="font-headline text-base md:text-lg text-secondary italic font-light mt-1 mb-4">
          The Slow Journey from Forest Canopy to Cocoa Melt.
        </p>

        <div className="p-4 md:p-5 rounded-2xl bg-surface-container-low text-on-surface-variant relative overflow-hidden shadow-sm">
          <div className="absolute -right-4 -bottom-4 w-24 h-24 rounded-full bg-secondary-container/25 pointer-events-none" />
          <p className="text-xs md:text-sm leading-relaxed relative z-10 max-w-3xl">
            {lang === 'zh'
              ? '从南美原始森林的遮阴种植园，到工坊内 72 小时的花岗岩慢磨。我们倾听土地与时间的节奏，让每一颗原生可可豆，保留最真挚的呼吸与风土。'
              : 'From shaded South American rainforest canopies to 72 hours on granite stone rollers, we follow the patient rhythm of soil and time.'}
          </p>
        </div>
      </header>

      {/* Interactive Origin Terroir Selector */}
      <section className="mt-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px] text-primary">public</span>
            <span className="text-xs tracking-wider text-primary font-semibold uppercase">
              {lang === 'zh' ? '可可全球风土微产区 · TERROIR' : 'CACAO MICRO-ORIGINS · TERROIR'}
            </span>
          </div>
          <span className="text-[10px] text-on-surface-variant uppercase tracking-widest">
            3 Origins
          </span>
        </div>

        {/* Terroir Tabs */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {ORIGIN_KEYS.map((key) => {
            const item = ORIGIN_TERROIRS[key];
            const active = selectedOrigin === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelectedOrigin(key)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-primary-container text-on-primary shadow-sm'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                {t(item.tabLabel)}
              </button>
            );
          })}
        </div>

        {/* Featured Terroir Card */}
        <div className="mt-3 rounded-2xl overflow-hidden bg-surface-container-lowest shadow-md grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 relative w-full h-56 lg:h-full lg:min-h-[280px] bg-surface-container">
            <SafeImage
              src={terroir.image}
              alt={terroir.estateBadge}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent" />
            <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full bg-surface/90 backdrop-blur-md text-primary text-[11px] font-semibold tracking-wide shadow-sm">
                {terroir.estateBadge}
              </span>
              <span className="flex items-center gap-1 text-on-primary text-[11px]">
                <span className="material-symbols-outlined text-[16px] text-tertiary-fixed">
                  eco
                </span>
                {t(terroir.forestLabel)}
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 p-4 md:p-6 grid grid-cols-2 gap-3 bg-surface-container-low content-center">
            <div className="p-3.5 rounded-xl bg-surface-container-lowest">
              <div className="flex items-center gap-1.5 text-secondary mb-1">
                <span className="material-symbols-outlined text-[16px]">thermostat</span>
                <span className="text-[11px] font-medium">
                  {lang === 'zh' ? '纬度与气候' : 'Latitude & Climate'}
                </span>
              </div>
              <p className="text-xs font-medium text-on-surface">{t(terroir.specs.climate)}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-lowest">
              <div className="flex items-center gap-1.5 text-secondary mb-1">
                <span className="material-symbols-outlined text-[16px]">nature</span>
                <span className="text-[11px] font-medium">
                  {lang === 'zh' ? '原生品种' : 'Cacao Variety'}
                </span>
              </div>
              <p className="text-xs font-medium text-on-surface">{t(terroir.specs.variety)}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-lowest">
              <div className="flex items-center gap-1.5 text-secondary mb-1">
                <span className="material-symbols-outlined text-[16px]">local_florist</span>
                <span className="text-[11px] font-medium">
                  {lang === 'zh' ? '风味特征' : 'Tasting Notes'}
                </span>
              </div>
              <p className="text-xs font-medium text-on-surface">{t(terroir.specs.flavor)}</p>
            </div>

            <div className="p-3.5 rounded-xl bg-surface-container-lowest">
              <div className="flex items-center gap-1.5 text-secondary mb-1">
                <span className="material-symbols-outlined text-[16px]">handshake</span>
                <span className="text-[11px] font-medium">
                  {lang === 'zh' ? '合作承诺' : 'Direct Pledge'}
                </span>
              </div>
              <p className="text-xs font-medium text-on-surface">{t(terroir.specs.pledge)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split: 5 Slow Steps + Sensory Evaluation & Pledge */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-start">
        {/* Craftsmanship Timeline: The 5 Slow Steps */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-primary-container" />
              <h2 className="font-headline text-xl text-primary font-semibold">
                {lang === 'zh' ? '5 道慢工匠艺' : '5 Steps of Slow Confection'}
              </h2>
            </div>
            <span className="text-[10px] text-secondary tracking-widest uppercase font-semibold">
              The 5 Slow Steps
            </span>
          </div>
          <p className="text-xs text-on-surface-variant mb-5">
            {lang === 'zh'
              ? '摒弃工业级极速流水线，遵循 19 世纪可可作坊的耐心节奏。'
              : 'Rejecting industrial speed in favor of unhurried 19th-century stone-craft patience.'}
          </p>

          <div className="relative pl-7 space-y-5">
            <div className="absolute left-2.5 top-3 bottom-4 w-0.5 bg-surface-container-highest" />

            {CRAFT_STEPS.map((item) => (
              <div key={item.step} className="relative">
                <div
                  className={`absolute -left-7 top-0 w-5 h-5 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-[10px] font-bold shadow-sm tabular-nums ${
                    item.featured ? 'ring-4 ring-secondary-container bg-primary' : ''
                  }`}
                >
                  {item.step}
                </div>

                <div
                  className={`bg-surface-container-lowest p-4 rounded-xl ${
                    item.featured ? 'shadow-md' : 'shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <h3 className="font-headline text-base text-primary font-medium">
                      {t(item.title)}
                    </h3>
                    <span className="text-[10px] text-secondary uppercase font-semibold whitespace-nowrap">
                      {item.subtitle}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {t(item.desc)}
                  </p>

                  {item.featured && (
                    <div className="relative w-full h-44 rounded-lg overflow-hidden mt-3 bg-surface-container">
                      <SafeImage
                        src={ORIGIN_MELANGEUR_IMAGE}
                        alt="Granite stone melangeur conching warm chocolate"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-transparent to-transparent" />
                      <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 flex-wrap">
                        <span className="px-2.5 py-1 rounded bg-surface/90 backdrop-blur-md text-primary text-[10px] font-semibold">
                          {lang === 'zh'
                            ? '细度达到 18 微米 · 丝绒般滑过舌尖'
                            : '18-Micron Velvet Refinement'}
                        </span>
                        <span className="text-on-primary text-[11px] flex items-center gap-1">
                          <span className="material-symbols-outlined text-[15px]">timer</span>
                          {lang === 'zh' ? '72h 慢熬' : '72h Conching'}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Right Column: Sensory Evaluation + Earth Pledge */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Sensory Radar & Flavor Notes Comparison */}
          <section className="bg-surface-container-low p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-secondary font-semibold">
                  SENSORY EVALUATION
                </span>
                <h2 className="font-headline text-xl text-primary font-medium mt-0.5">
                  {lang === 'zh' ? '风土感官图谱' : 'Terroir Sensory Profile'}
                </h2>
              </div>
              <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-[20px]">insights</span>
              </div>
            </div>

            <p className="text-xs text-on-surface-variant mb-4 leading-relaxed">
              {t(terroir.evaluationSummary)}
            </p>

            <div className="space-y-3.5">
              {terroir.metrics.map((metric) => (
                <div key={metric.label.en}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-on-surface font-medium">
                      {t(metric.label)}
                    </span>
                    <span className="text-xs text-primary font-bold tabular-nums">
                      {metric.score.toFixed(1)} / 10
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden">
                    <div
                      className="h-full rounded-full bg-primary-container transition-all duration-500"
                      style={{ width: `${metric.score * 10}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 mt-5 pt-2">
              {terroir.hashtags.map((tag) => (
                <span
                  key={tag.en}
                  className="px-2.5 py-1 rounded-full bg-surface-container-lowest text-on-surface text-[11px]"
                >
                  {t(tag)}
                </span>
              ))}
            </div>
          </section>

          {/* Earth & Forest Pledge */}
          <section className="p-6 rounded-2xl bg-surface-container-lowest shadow-sm flex flex-col gap-3.5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-secondary-container/40 flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[26px] text-primary">
                  verified
                </span>
              </div>
              <div>
                <h3 className="font-headline text-lg text-primary font-medium">
                  {lang === 'zh'
                    ? '大地契约 · Earth & Forest Pledge'
                    : 'Earth & Forest Pledge'}
                </h3>
                <p className="text-[10px] text-secondary uppercase tracking-widest font-semibold">
                  TRACEABILITY &amp; ETHICS
                </p>
              </div>
            </div>

            <div className="space-y-2.5 mt-1">
              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">
                  park
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface">
                    {lang === 'zh' ? '零砍伐农林复合系统：' : 'Zero-Deforestation Agroforestry: '}
                  </strong>
                  {lang === 'zh'
                    ? '可可树与香蕉树、高冠雨林乔木共生，维护原始生物多样性。'
                    : 'Cacao grows beneath native canopy and banana trees to protect rainforest biodiversity.'}
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">
                  recycling
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface">
                    {lang === 'zh' ? '100% 可降解包装：' : '100% Compostable Packaging: '}
                  </strong>
                  {lang === 'zh'
                    ? '内膜采用可堆肥植物纤维素，外盒为 FSC 认证原色艺术纸。'
                    : 'Plant-cellulose inner wrap paired with FSC-certified unbleached art paper.'}
                </p>
              </div>

              <div className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-primary shrink-0 mt-0.5">
                  volunteer_activism
                </span>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  <strong className="text-on-surface">
                    {lang === 'zh' ? '农夫直联共享：' : 'Farmer Profit Sharing: '}
                  </strong>
                  {lang === 'zh'
                    ? '直接将零售收益的固定比例反哺原产地社区学校与医疗站。'
                    : 'A dedicated share of every bar supports local origin schools and clinics.'}
                </p>
              </div>
            </div>

            <div className="mt-1 bg-surface-container-low p-3 rounded-xl flex items-center justify-between gap-2">
              <span className="text-[11px] text-secondary font-medium">
                {lang === 'zh' ? '庄园批次追溯码：' : 'Batch Traceability:'}
              </span>
              <span className="font-mono text-xs font-semibold text-primary tracking-widest bg-surface px-2.5 py-0.5 rounded tabular-nums">
                {terroir.batchCode}
              </span>
            </div>
          </section>
        </div>
      </div>

      {/* Slogan Banner & Call to Action */}
      <section className="mt-10">
        <div className="rounded-3xl bg-primary-container text-on-primary p-6 md:p-8 shadow-xl text-center flex flex-col items-center">
          <span className="material-symbols-outlined text-[32px] text-tertiary-fixed mb-2">
            hourglass_empty
          </span>
          <h2 className="font-headline text-2xl font-medium text-on-primary mb-1">
            {lang === 'zh'
              ? '让时间说话，慢也是一种滋味。'
              : 'Let time speak—patience has a flavor.'}
          </h2>
          <p className="font-headline text-base text-tertiary-fixed italic font-light mb-6">
            Taste the Patience of Nature.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full max-w-md">
            <button
              type="button"
              onClick={handleOpenOriginProduct}
              className="w-full py-3.5 px-6 rounded-full bg-surface text-primary text-xs font-semibold shadow-md active:scale-[0.98] hover:bg-secondary-fixed transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t(terroir.ctaLabel)}</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('products')}
            className="mt-4 text-tertiary-fixed hover:text-on-primary text-xs font-medium transition-colors underline underline-offset-4 decoration-tertiary-fixed/40 cursor-pointer"
          >
            {lang === 'zh' ? '返回产品目录 · Back to Catalog' : 'Back to Catalog'}
          </button>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer className="mt-10 pt-4 pb-4 text-center">
        <div className="flex items-center justify-center gap-2 mb-1 text-primary">
          <span className="font-headline text-lg font-bold tracking-widest">ANCOO</span>
        </div>
        <p className="text-[10px] text-secondary tracking-widest uppercase mb-1">
          CRAFT COCOA ARCHIVE · 纯粹可可 · 慢度时光
        </p>
        <p className="text-[11px] text-on-surface-variant/70">
          © 2025 ANCOO CRAFT CACAO CO. ALL RIGHTS RESERVED.
        </p>
      </footer>
    </div>
  );
};
