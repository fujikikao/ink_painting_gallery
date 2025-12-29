/**
 * Ink Painting Gallery - Figures Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase figure artworks
 * - Elegant presentation of paintings
 * - Focus on human beauty and artistic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function FiguresPage() {
  const category = CATEGORIES.find(cat => cat.id === 'figures');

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
                人物畫是中國傳統繪畫中最具表現力的創作形式。藝術家通過細膩的筆墨技法，捕捉人物的姿態、神韻、氣質和精神世界。無論是歷史人物、文人雅士還是仕女佳人，每一個人物形象都承載著藝術家對人生、品德和精神的深刻理解。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                人物畫常常與自然景物相結合，形成和諧的藝術場景。不同的人物代表著不同的精神品質和人生境界，是表達藝術家人文關懷和哲學思想的重要媒介。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 人物表情與神態的傳達</li>
                  <li>• 衣著與髮飾的精細刻畫</li>
                  <li>• 身體語言與姿態的表現</li>
                  <li>• 氣質與精神的呈現</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 人物身份與特徵的選擇</li>
                  <li>• 背景環境的營造</li>
                  <li>• 人物之間的關係表現</li>
                  <li>• 整體意境與故事性</li>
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
                    src="/images/figures-artwork-01.png"
                    alt="竹下仕女"
                    className="w-full max-w-md h-auto object-contain rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    竹下仕女
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    這件作品以傳統水墨畫技法呈現，將一位優雅的仕女與竹子、梅花、蘭花相結合。仕女身著華美的傳統服飾，姿態優雅從容，眼神溫柔而深邃。藝術家運用細膩的筆墨層次，精確刻畫了人物的面部表情、衣著褶皺和髮飾細節。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    背景中的竹子象徵著高潔與堅韌，梅花代表著傲骨與品德，蘭花寓意著優雅與高尚。整體構圖遵循傳統國畫的留白原則，充滿了詩意和禪意，完美詮釋了中國古代女性的氣質與修養。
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
                  <li>• 人物面部的精細刻畫</li>
                  <li>• 衣著褶皺的墨色運用</li>
                  <li>• 髮飾與頭飾的細節表現</li>
                  <li>• 背景與人物的空間關係</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  文化象徵
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  仕女在中國傳統文化中象徵著高潔、優雅和精神修養。與竹、梅、蘭的組合強調了品德的高尚和氣質的優雅。這件作品通過人物與植物的結合，傳達了藝術家對於理想女性形象和傳統美德的追求。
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
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'figures')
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
