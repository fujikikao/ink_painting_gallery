/**
 * Ink Painting Gallery - Plum, Orchid, Bamboo, Chrysanthemum Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase the Four Gentlemen artworks
 * - Elegant presentation of noble plants
 * - Focus on spiritual and symbolic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function PlumOrchidBambooPage() {
  const category = CATEGORIES.find(cat => cat.id === 'plum-orchid-bamboo-chrysanthemum');

  if (!category) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif font-bold text-foreground mb-4">
            頁面未找到
          </h1>
          <Link href="/">
            <a className="text-accent hover:underline">
              返回首頁
            </a>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container py-4 md:py-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="flex items-center gap-2 text-foreground hover:text-accent transition-colors">
                <ChevronLeft className="w-4 md:w-5 h-4 md:h-5" />
                <span className="text-lg md:text-2xl font-serif font-bold">
                  水墨國畫創作展廊
                </span>
              </a>
            </Link>
            <nav className="hidden md:flex items-center gap-0.5 overflow-x-auto">
              {CATEGORIES.map((cat: typeof CATEGORIES[number]) => (
                <Link key={cat.id} href={`/${cat.slug}`}>
                  <a className={`nav-link text-sm ${cat.id === category.id ? 'active' : ''}`}>
                    {cat.name}
                  </a>
                </Link>
              ))}
            </nav>
            {/* Mobile menu indicator */}
            <div className="md:hidden text-sm text-foreground/60">
              ≡
            </div>
          </div>
        </div>
      </header>

      {/* Category Header */}
      <section className="py-12 md:py-20 ink-wash">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="text-5xl md:text-6xl mb-4 md:mb-6">{category.icon}</div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground">
              {category.name}
            </h1>
            <div className="accent-line w-12 mx-auto"></div>
            <p className="text-base md:text-lg text-foreground/70">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="ink-divider"></div>

      {/* Content Section */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <div className="ink-card mb-8">
              <h2 className="text-2xl font-serif font-bold text-foreground mb-4">
                創作介紹
              </h2>
              <p className="text-foreground/70 leading-relaxed mb-4">
                梅、蘭、竹、菊被譽為「四君子」，是中國傳統文人畫中最具代表性的題材。這四種植物各具獨特的品格和精神寓意：梅花傲雪凌霜象徵堅韌不拔，蘭花幽香遠逸代表高潔優雅，竹子挺拔虛心體現謙遜剛直，菊花傲霜綻放寓意長壽高潔。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                四君子的組合創作體現了文人對於品德修養的追求和對於自然精神的讚頌。每一件作品都是藝術家精神世界的寫照，是傳統文化中最高尚的精神象徵。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 各植物獨特的筆墨表現</li>
                  <li>• 四種植物的和諧組合</li>
                  <li>• 墨色層次的豐富變化</li>
                  <li>• 精神意境的深層表達</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 四君子的選擇與搭配</li>
                  <li>• 季節特徵的表現</li>
                  <li>• 空間構圖的平衡</li>
                  <li>• 文化象徵的傳達</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="ink-divider"></div>

      {/* Featured Artworks Section */}
      <section className="py-12 md:py-20 ink-wash">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
              代表作品
            </h2>
            <div className="accent-line w-8 mb-10"></div>

            {/* Artwork 1 */}
            <div className="mb-12">
              <div className="ink-card overflow-hidden">
                <div className="mb-6 flex justify-center">
                  <img
                    src="/images/plum-orchid-bamboo-chrysanthemum-01.png"
                    alt="四君子圖"
                    className="w-full max-w-md h-auto object-contain rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    四君子圖
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    這件作品以傳統水墨畫技法呈現四君子的完美組合。左上梅花枝條蒼勁有力，花朵清雅綻放；左下蘭花葉片柔和優雅，花姿高潔；中央竹子挺拔直立，節節分明；右側菊花盛開，花瓣層疊豐富。藝術家運用不同的筆墨技法詮釋每一種植物的獨特氣質。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    整體構圖遵循傳統國畫的留白原則，四種植物各得其所，相互呼應。墨色的濃淡變化豐富而和諧，充分表現了四君子各自的品格特徵和精神寓意，是文人畫傳統的完美詮釋。
                  </p>
                </div>
              </div>
            </div>

            {/* Four Gentlemen Details */}
            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  梅花 · 傲骨
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  梅花凌寒綻放，象徵堅韌不拔的品格。其蒼勁的枝條和清雅的花朵代表著不畏困難、傲然挺立的精神。在傳統文人畫中，梅花常被用來表達對於高潔品德的追求。
                </p>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  蘭花 · 高潔
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  蘭花幽香遠逸，象徵高潔優雅的品質。其柔和的葉片和精致的花朵代表著溫柔內斂、品德高尚的氣質。蘭花常被文人墨客視為精神寄託的對象。
                </p>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  竹子 · 謙遜
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  竹子挺拔虛心，象徵謙遜剛直的品格。其中空的結構代表著虛懷若谷的精神，其直立的姿態體現了不屈的氣節。竹子是文人修養的象徵。
                </p>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  菊花 · 長壽
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  菊花傲霜綻放，象徵長壽高潔的品質。其豐富的花瓣和堅韌的花莖代表著生命的活力和精神的永恆。菊花常被用來表達對於美好生活的祝願。
                </p>
              </div>
            </div>

            {/* Technique Analysis */}
            <div className="ink-card">
              <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                技法分析
              </h4>
              <p className="text-sm text-foreground/70 leading-relaxed mb-3">
                四君子的繪畫各有其獨特的筆墨技法。梅花以蒼勁的線條表現枝幹，以輕盈的筆觸描繪花朵；蘭花以柔和的曲線勾勒葉片，以精致的點染表現花蕊；竹子以直立的筆畫表現節節分明的竹竿，以流暢的線條表現竹葉；菊花以層疊的筆觸表現花瓣，以墨色的濃淡變化表現花的立體感。
              </p>
              <p className="text-sm text-foreground/70 leading-relaxed">
                整體構圖中，四種植物各得其所，相互呼應，形成完整的藝術整體。墨色的運用從濃到淡，從實到虛，充分表現了東方美學中的留白和意境。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="ink-divider"></div>

      {/* Related Categories */}
      <section className="py-12 md:py-20">
        <div className="container">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
            其他類別
          </h2>
          <div className="accent-line w-8 mb-8"></div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'plum-orchid-bamboo-chrysanthemum')
              .slice(0, 6)
              .map((cat: typeof CATEGORIES[number]) => (
                <Link key={cat.id} href={`/${cat.slug}`}>
                  <a className="group">
                    <div className="ink-card h-full cursor-pointer">
                      <div className="flex items-start gap-3 h-full flex-col">
                        <div className="text-3xl md:text-4xl group-hover:scale-110 transition-transform duration-300">
                          {cat.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-serif font-bold text-foreground mb-1 md:mb-2">
                            {cat.name}
                          </h3>
                          <p className="text-xs md:text-sm text-foreground/60">
                            {cat.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </a>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 bg-background/50">
        <div className="container">
          <div className="text-center text-sm text-foreground/60">
            <p>© 2024 水墨國畫創作展廊 | 傳承東方藝術，創新筆墨之美</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
