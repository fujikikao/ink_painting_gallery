/**
 * Ink Painting Gallery - Birds Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase bird artworks
 * - Elegant presentation of paintings
 * - Focus on avian beauty and artistic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function BirdsPage() {
  const category = CATEGORIES.find(cat => cat.id === 'birds');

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
                鳥類畫是中國傳統繪畫中最具靈動性的創作形式。藝術家通過細膩的筆墨技法，捕捉鳥類的姿態、神韻和生命力，將自然界中飛翔的精靈完美呈現在紙上。每一隻鳥都承載著藝術家對自由、優雅和生命的理解。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                鳥類畫常與花卉、樹木相結合，形成和諧的自然場景。不同的鳥類代表著不同的寓意，是表達藝術家精神世界和人生哲學的重要媒介。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 鳥類姿態的生動表現</li>
                  <li>• 羽毛紋理的精細刻畫</li>
                  <li>• 眼神的靈動傳達</li>
                  <li>• 飛行動態的捕捉</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 鳥類的品種選擇</li>
                  <li>• 棲息環境的營造</li>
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
                <div className="mb-6">
                  <img
                    src="/images/birds-artwork-01.jpg"
                    alt="飛馬與鳥類"
                    className="w-full h-auto object-cover rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    飛馬與鳥類
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    這件作品以壁畫形式呈現，將傳統繪畫與現代藝術完美結合。畫面中央的飛馬展現了力量與優雅，周圍飛翔的鳥類象徵著自由與希望。藝術家運用豐富的色彩層次和動態的構圖，創造了充滿生命力的藝術場景。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    作品背景的天空和雲彩營造了遼闊的意境，而前景的人物與書籍則暗示了文化與知識的傳承。整體構圖充滿了詩意和哲學思考，是傳統與現代藝術對話的完美例證。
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
                  <li>• 鳥類翅膀的動態表現</li>
                  <li>• 色彩漸變與光影效果</li>
                  <li>• 空間透視的營造</li>
                  <li>• 細節與整體的平衡</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  文化象徵
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  鳥類在東方文化中象徵著自由、高潔和靈性。飛翔的鳥代表著對理想的追求和精神的超越。這件作品通過多隻鳥類的組合，表達了對多元美的讚美和對和諧共存的期許。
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
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'birds')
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
