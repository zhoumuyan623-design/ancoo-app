import React, { useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { useAncoo } from '../context/AncooContext';
import {
  PRODUCTS,
  STORY_HERO_IMAGE,
  STORY_TEMPERING_IMAGE,
} from '../data/ancooData';

const PHILOSOPHY_CARDS = [
  {
    id: 'acceptance',
    num: '01',
    tag: 'ATTITUDE',
    badge: 'Acceptance',
    icon: 'favorite',
    title: { zh: '情绪接纳', en: 'Emotional Acceptance' },
    desc: {
      zh: '喜悦、疲惫或片刻焦虑，皆是生命生动的笔触。无须隐藏，每种滋味都值得被温和包裹。',
      en: 'Joy, weariness, or fleeting anxiety are all honest brushstrokes of life. Nothing needs hiding.',
    },
    pairing: {
      zh: '心境映照：深烘 85% 极黑黑巧 · 苦后甘醇',
      en: 'Resonance: 85% Smoked Dark Reserve · Deep Finish',
    },
    productId: 'no-03',
  },
  {
    id: 'gentle',
    num: '02',
    tag: 'PRESENCE',
    badge: 'Gentle',
    icon: 'cloud_sync',
    title: { zh: '温柔陪伴', en: 'Gentle Companionship' },
    desc: {
      zh: '不施加评判，不催促前行。ANCOO 就像身边安静的倾听者，在微甜与微苦间陪你片刻。',
      en: 'No judgment, no urgency. ANCOO sits beside you like a quiet friend between sweet and bitter.',
    },
    pairing: {
      zh: '心境映照：晚安薰衣草白桦生巧 · 暖意入怀',
      en: 'Resonance: 65% Lavender & Birch Ganache · Warmth',
    },
    productId: 'no-02',
  },
  {
    id: 'playful',
    num: '03',
    tag: 'INSPIRATION',
    badge: 'Playful',
    icon: 'flare',
    title: { zh: '趣味表达', en: 'Playful Expression' },
    desc: {
      zh: '可可的千万种风味变幻——海盐、烟熏、雪松与蜜柚，让品尝成为一场不被定义的灵感游戏。',
      en: 'Sea salt, smoke, cedar, and yuzu—turning each tasting into an unscripted sensory discovery.',
    },
    pairing: {
      zh: '心境映照：柑橘蜜柚高山黑巧 · 灵光跳跃',
      en: 'Resonance: 72% Highland Yuzu · Bright Spark',
    },
    productId: 'no-04',
  },
  {
    id: 'selfcare',
    num: '04',
    tag: 'RITUAL',
    badge: 'Self-care',
    icon: 'spa',
    title: { zh: '日常自我关怀', en: 'Everyday Self-Care' },
    desc: {
      zh: '不需要盛大的仪式，只需在疲倦时剥开一颗黑巧，给紧绷的神经一个深呼吸的出口。',
      en: 'No grand occasion needed—simply unwrap one square and give tired nerves room to exhale.',
    },
    pairing: {
      zh: '心境映照：70% 厄瓜多尔纯黑块 · 3分钟冥想',
      en: 'Resonance: 70% Ecuador Single Origin · 3m Pause',
    },
    productId: 'no-01',
  },
];

const MANIFESTO_STATEMENTS = [
  {
    num: '01',
    en: '“Everyone deserves a pause.”',
    zh: '每个人，都值得拥有一段只属于自己的暂停。',
    note: {
      zh: '世界不会因为你停下 5 分钟而停止运转，但你的内心会因这 5 分钟而重获温润充盈。',
      en: 'The world keeps turning while you pause for five minutes—and your inner spirit returns restored.',
    },
  },
  {
    num: '02',
    en: '“Good emotions come from genuine flavor and thoughtful care.”',
    zh: '美好的情绪，源自纯粹真实的本味与恰如其分的关照。',
    note: {
      zh: '剔除繁复冗余的工业糖精，留下微酸、花果与土壤原香，正如真实真诚的生活一样饱满动人。',
      en: 'Stripping away artificial excess to leave bright fruit, earth, and honest craft.',
    },
  },
  {
    num: '03',
    en: '“Companionship should be available every day, not just given as a gift.”',
    zh: '陪伴应当融于日常三餐四季，而不只是特定节日的短暂问候。',
    note: {
      zh: '把仪式感从神坛请进晨起的一杯热可可、午后的抽屉小盒，以及深夜阅读灯下的伴侣。',
      en: 'Bringing ritual down from special occasions into morning cocoa, desk drawers, and late-night reading.',
    },
  },
];

export const OurStoryPage: React.FC = () => {
  const { lang, t, navigate, openProductDetail } = useAncoo();
  const [activeCardId, setActiveCardId] = useState<string>('acceptance');

  return (
    <div className="w-full pb-10">
      {/* Top Breathing Space & Journal Issue Header */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 pt-4 pb-8 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container/60 text-on-secondary-container text-[10px] font-semibold tracking-widest uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            BRAND ESSAY · 品牌慢语 · 卷首录
          </span>
          <span className="text-[10px] text-outline tracking-wider font-medium">
            ISSUE NO. 04
          </span>
        </div>

        <div className="mt-2">
          <h1 className="font-headline text-[30px] lg:text-[40px] text-primary tracking-tight font-medium leading-[1.2] text-balance">
            {lang === 'zh' ? (
              <>
                有时候，
                <br />
                我们只是需要停下来。
              </>
            ) : (
              'Sometimes, you just need to pause.'
            )}
          </h1>
          <p className="text-xs text-secondary tracking-widest uppercase mt-2 opacity-90">
            {lang === 'zh'
              ? 'Sometimes, you just need to pause.'
              : 'ANCOO Brand Essay · Volume 04'}
          </p>
        </div>

        <p className="text-sm md:text-[15px] text-on-surface-variant mt-1 leading-relaxed max-w-2xl">
          {lang === 'zh'
            ? '生活总是匆忙。在学习、工作、期待和各种责任之间，我们常常忘记照顾自己。ANCOO 的诞生，源自于一次关于停留的温柔对话。'
            : 'Life rushes between deadlines, expectations, and duties. ANCOO began as a quiet conversation about giving yourself permission to pause.'}
        </p>
      </section>

      {/* Section 1 Hero Cinematic Lifestyle Visual */}
      <div className="max-w-6xl mx-auto md:px-8 mb-10">
        <div className="relative w-full h-80 md:h-96 md:rounded-3xl overflow-hidden flex flex-col justify-end p-5 md:p-8 shadow-sm">
          <SafeImage
            src={STORY_HERO_IMAGE}
            alt="Handcrafted dark chocolate slabs on ceramic dish"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary-container/80 via-primary-container/20 to-transparent" />

          <div className="relative z-10 bg-surface/90 backdrop-blur-md p-4 rounded-xl max-w-sm shadow-sm">
            <div className="flex items-center gap-1.5 text-primary mb-1">
              <span className="material-symbols-outlined text-[16px]">coffee</span>
              <span className="text-[10px] tracking-wider uppercase font-semibold">
                CACAO PAUSE RITUAL
              </span>
            </div>
            <p className="text-xs text-on-surface-variant leading-snug">
              {lang === 'zh'
                ? '阳光倾泻的瞬间，可可脂开始在掌心微微融化，留给感官一次深呼吸。'
                : 'As warm light hits the ceramic plate, raw cacao butter softens and invites a deep breath.'}
            </p>
          </div>
        </div>
      </div>

      {/* Section 2 — Why ANCOO Exists */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="h-px w-6 bg-secondary" />
              <span className="text-[10px] tracking-widest text-secondary uppercase font-semibold">
                OUR ORIGIN &amp; REASON · 缘起
              </span>
            </div>
            <h2 className="font-headline text-2xl md:text-3xl text-primary mt-1 font-medium leading-snug">
              {lang === 'zh' ? (
                <>
                  我们相信，
                  <br />
                  每一种情绪都值得被接纳。
                </>
              ) : (
                'We believe every emotion deserves space.'
              )}
            </h2>
            <p className="text-[11px] text-outline tracking-wider uppercase">
              We believe every emotion deserves space.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Editorial Quote Card */}
            <div className="relative bg-surface-container-low rounded-2xl p-6 shadow-sm">
              <div className="absolute -top-3 left-6 px-2 bg-surface-container text-primary font-serif text-[28px] leading-none select-none rounded">
                “
              </div>
              <p className="text-sm md:text-[15px] text-on-surface leading-relaxed pt-2">
                {lang === 'zh'
                  ? 'ANCOO 希望将温柔与陪伴带入日常。我们相信，放松不应该只是特殊时刻才能拥有的奢侈品，而是一块巧克力的融化时间里，属于你与自己独处的安宁。'
                  : 'ANCOO brings gentleness into ordinary days. True rest is not a rare luxury—it lives inside the few quiet minutes a square of chocolate melts on your tongue.'}
              </p>
              <div className="mt-4 flex items-center justify-between pt-2">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-primary-container text-on-primary flex items-center justify-center text-[10px] font-semibold">
                    A
                  </span>
                  <span className="text-xs text-on-surface font-medium">
                    {lang === 'zh' ? 'ANCOO 创研工坊记' : 'ANCOO Atelier Note'}
                  </span>
                </div>
                <span className="material-symbols-outlined text-outline text-[18px]">
                  verified
                </span>
              </div>
            </div>

            {/* Craft & Origin Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {[
                {
                  icon: 'eco',
                  title: { zh: '100% 纯可可脂', en: '100% Cocoa Butter' },
                  sub: { zh: '零人工香精 · 极简配方', en: 'Zero Artificial Flavors' },
                },
                {
                  icon: 'hourglass_top',
                  title: { zh: '72h 低温慢磨', en: '72h Stone Conch' },
                  sub: { zh: '保留原始风味与微量元素', en: 'Retains Native Polyphenols' },
                },
                {
                  icon: 'travel_explore',
                  title: { zh: '单一庄园直采', en: 'Single Estate Direct' },
                  sub: { zh: '公平贸易 · 森林友好溯源', en: 'Fair Trade · Shade-Grown' },
                },
              ].map((item) => (
                <div
                  key={item.icon}
                  className="flex flex-col justify-between p-3.5 rounded-xl bg-surface-container gap-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[19px]">
                      {item.icon}
                    </span>
                    <span className="text-xs font-semibold text-on-surface">
                      {t(item.title)}
                    </span>
                  </div>
                  <span className="text-[11px] text-secondary font-medium">
                    {t(item.sub)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Divider */}
      <div className="max-w-6xl mx-auto px-5 md:px-8 flex items-center gap-3">
        <div className="h-px flex-1 bg-surface-container-high" />
        <span className="material-symbols-outlined text-outline text-[16px]">
          all_inclusive
        </span>
        <div className="h-px flex-1 bg-surface-container-high" />
      </div>

      {/* Section 3 — Brand Philosophy (4 Interactive Philosophy Cards) */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-px w-6 bg-secondary" />
            <span className="text-[10px] tracking-widest text-secondary uppercase font-semibold">
              BRAND PHILOSOPHY
            </span>
          </div>
          <h2 className="font-headline text-2xl text-primary mt-1 font-medium">
            {lang === 'zh' ? '四大品牌心绪哲学' : 'Four Pillars of Mindful Craft'}
          </h2>
          <p className="text-xs text-on-surface-variant mt-1">
            {lang === 'zh'
              ? '四重感官锚点，指引每一次回归内心的味觉探索。点击卡片可赏鉴对应风味。'
              : 'Four sensory anchors guiding every return to stillness. Click a pillar to inspect its paired chocolate.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PHILOSOPHY_CARDS.map((card) => {
            const isActive = activeCardId === card.id;
            const matchedProduct = PRODUCTS.find((p) => p.id === card.productId);
            return (
              <div
                key={card.id}
                onClick={() => setActiveCardId(card.id)}
                className={`group rounded-2xl p-5 transition-all duration-200 cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-surface-container-lowest shadow-md ring-1 ring-primary-container/20'
                    : 'bg-surface-container-lowest shadow-sm hover:shadow-md'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-secondary-container/70 flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-[21px]">
                          {card.icon}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-outline tracking-wider uppercase block">
                          {card.num} / {card.tag}
                        </span>
                        <h3 className="font-headline text-lg text-primary font-medium">
                          {t(card.title)}
                        </h3>
                      </div>
                    </div>
                    <span className="text-[10px] px-2.5 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-medium">
                      {card.badge}
                    </span>
                  </div>

                  <p className="text-xs md:text-sm text-on-surface-variant mt-3 leading-relaxed">
                    {t(card.desc)}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-surface-container flex items-center justify-between gap-2 text-secondary text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
                    <span>{t(card.pairing)}</span>
                  </div>
                  {matchedProduct && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openProductDetail(matchedProduct);
                      }}
                      className="text-primary-container font-semibold hover:underline whitespace-nowrap cursor-pointer"
                    >
                      {lang === 'zh' ? '赏味 →' : 'View →'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Inset: Artisan Tempering */}
      <div className="max-w-6xl mx-auto px-5 md:px-8">
        <div className="relative rounded-2xl overflow-hidden shadow-sm h-56 md:h-72">
          <SafeImage
            src={STORY_TEMPERING_IMAGE}
            alt="Artisan tempering molten dark chocolate on marble"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-container/30" />
          <div className="absolute bottom-4 left-4 right-4 bg-surface-container-lowest/92 backdrop-blur-md p-3.5 rounded-xl flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] text-primary font-semibold block tracking-wider uppercase">
                ATELIER NOTES
              </span>
              <span className="text-xs text-on-surface-variant">
                {lang === 'zh'
                  ? '匠心温控调温，让结晶形态达到如丝般融点'
                  : 'Hand-tempered on marble for a clean snap and velvety 34°C melt'}
              </span>
            </div>
            <span className="material-symbols-outlined text-primary text-[20px]">
              science
            </span>
          </div>
        </div>
      </div>

      {/* Section 4 — Brand Manifesto */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 py-10 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-px w-6 bg-secondary" />
            <span className="text-[10px] tracking-widest text-secondary uppercase font-semibold">
              BRAND MANIFESTO
            </span>
          </div>
          <h2 className="font-headline text-2xl text-primary mt-1 font-medium">
            {lang === 'zh' ? '核心主张 · Brand Manifesto' : 'Brand Manifesto'}
          </h2>
          <p className="text-xs text-on-surface-variant mt-1">
            {lang === 'zh'
              ? '三句关于慢下来的独白，写给每一个在快节奏中奔跑的你。'
              : 'Three quiet promises written for anyone moving through a hurried world.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MANIFESTO_STATEMENTS.map((stmt) => (
            <div
              key={stmt.num}
              className="bg-surface-container p-6 rounded-2xl relative overflow-hidden flex flex-col justify-between"
            >
              <div className="text-[52px] font-headline font-light text-secondary-container/45 absolute -right-1 -bottom-3 select-none tabular-nums">
                {stmt.num}
              </div>
              <div className="relative z-10">
                <p className="text-[10px] text-secondary uppercase tracking-widest font-semibold mb-2">
                  Statement / {stmt.num}
                </p>
                <h3 className="font-headline text-lg text-primary font-medium leading-snug">
                  {stmt.en}
                </h3>
                <p className="text-sm text-on-surface-variant mt-2 font-medium">
                  {stmt.zh}
                </p>
                <p className="text-xs text-outline mt-2.5 leading-relaxed">
                  {t(stmt.note)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 5 — Brand Slogan & Closing Ritual Card */}
      <section className="max-w-6xl mx-auto px-5 md:px-8 pb-6 flex flex-col gap-6">
        <div className="bg-primary-container text-on-primary rounded-3xl p-6 md:p-10 shadow-md relative overflow-hidden">
          <div className="absolute -right-8 -top-8 w-44 h-44 bg-on-primary-container/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 flex flex-col gap-3 text-center items-center py-2">
            <span className="inline-flex items-center gap-1 text-primary-fixed text-[10px] tracking-widest uppercase font-semibold">
              SLOGAN &amp; INVITATION
            </span>

            <div className="my-1">
              <h2 className="font-headline text-2xl md:text-3xl text-primary-fixed tracking-tight font-medium">
                {lang === 'zh' ? '每一种滋味，都是自己。' : 'Every flavor, a part of you.'}
              </h2>
              <p className="text-xs text-primary-fixed-dim uppercase tracking-widest mt-1">
                Every flavor, a part of you.
              </p>
            </div>

            <p className="text-xs md:text-sm text-surface-container-high/90 max-w-md mt-1 leading-relaxed">
              {lang === 'zh'
                ? '无论今天的生活是清甜、微酸还是醇苦，ANCOO 都陪你一同细细品鉴。'
                : 'Whether today tastes sweet, tart, or deeply roasted, ANCOO is here to savor it alongside you.'}
            </p>

            <div className="w-full max-w-md flex flex-col sm:flex-row gap-3 mt-4">
              <button
                type="button"
                onClick={() => navigate('mood')}
                className="flex-1 min-h-[48px] px-5 rounded-full bg-surface text-primary text-xs font-semibold flex items-center justify-center gap-2 shadow-sm active:scale-[0.98] hover:bg-secondary-fixed transition-all group cursor-pointer"
              >
                <span>
                  {lang === 'zh' ? '开启今日心绪配方' : 'Find Your Cocoa Mood'}
                </span>
                <span className="material-symbols-outlined text-[18px] transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </button>

              <button
                type="button"
                onClick={() => navigate('origin')}
                className="flex-1 min-h-[48px] px-5 rounded-full bg-primary/45 text-surface-container text-xs font-medium flex items-center justify-center gap-1.5 transition-colors hover:bg-primary/65 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">menu_book</span>
                <span>
                  {lang === 'zh' ? '探索产地与匠人工艺' : 'Origin & Craft'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Colophon Footer */}
        <div className="flex flex-col items-center text-center gap-1 pt-2">
          <span className="text-[10px] text-outline tracking-wider uppercase font-semibold">
            ANCOO CHOCOLATE ARCHIVE
          </span>
          <p className="text-xs text-on-surface-variant">
            {lang === 'zh'
              ? '纯净可可 · 慢度时光 · 情绪抚慰'
              : 'Pure Cacao · Slow Living · Mindful Comfort'}
          </p>
          <div className="flex items-center gap-1.5 text-outline text-[10px] mt-1">
            <span>© 2025 ANCOO CRAFT CACAO CO.</span>
            <span>·</span>
            <span>SHANGHAI &amp; BOGOTÁ</span>
          </div>
        </div>
      </section>
    </div>
  );
};
