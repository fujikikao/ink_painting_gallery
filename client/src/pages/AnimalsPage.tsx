/**
 * Ink Painting Gallery - Animals Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase animal artworks
 * - Elegant presentation of paintings
 * - Focus on animal beauty and artistic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function AnimalsPage() {
  const category = CATEGORIES.find(cat => cat.id === 'animals');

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
                動物畫是中國傳統繪畫中最具表現力的創作形式之一。藝術家通過細膩的筆墨技法，捕捉各種動物的姿態、神韻和性格特徵，將自然界中的生靈完美呈現在紙上。從溫順的家畜到野生的猛獸，每一隻動物都承載著藝術家對生命的理解和敬畏。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                動物畫常常與自然景物相結合，形成和諧的生態場景。不同的動物代表著不同的品德和精神寄託，是表達藝術家人生哲學和精神追求的重要媒介。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 動物姿態的生動表現</li>
                  <li>• 毛髮紋理的精細刻畫</li>
                  <li>• 眼神與表情的傳達</li>
                  <li>• 動作與運動的捕捉</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 動物品種的選擇</li>
                  <li>• 生活環境的營造</li>
                  <li>• 季節特徵的表現</li>
                  <li>• 整體構圖的平衡</li>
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
                    src="/images/animals-artwork-01.png"
                    alt="竹下小貓"
                    className="w-full max-w-md h-auto object-contain rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    竹下小貓
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    這件作品以傳統水墨畫技法呈現，將一隻可愛的小貓與竹子、梅花相結合。小貓坐姿優雅，眼神清澈有神，展現了貓科動物獨特的氣質。藝術家運用細膩的筆墨層次，精確刻畫了小貓的毛髮紋理和身體輪廓。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    背景中的竹子象徵著高潔與堅韌，梅花代表著傲骨與品德，與小貓的溫順形成了對比與和諧。整體構圖遵循傳統國畫的留白原則，充滿了詩意和禪意，是動物畫中的佳作。
                  </p>
                </div>
              </div>
            </div>

            {/* Artwork Information */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  技法分析
                </h4>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 動物毛髮的分層表現</li>
                  <li>• 墨色濃淡的漸變運用</li>
                  <li>• 眼睛與鬚鬚的細節刻畫</li>
                  <li>• 背景與前景的空間關係</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  文化象徵
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  貓在東方文化中象徵著靈性、獨立和神秘。與竹子、梅花的組合強調了高潔的品德和堅定的精神。這件作品通過動物與植物的結合，傳達了藝術家對於和諧自然和精神修養的追求。
                </p>
              </div>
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
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'animals')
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
