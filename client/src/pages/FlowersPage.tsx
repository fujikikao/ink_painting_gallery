/**
 * Ink Painting Gallery - Flowers Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase flower and bird artworks
 * - Elegant presentation of paintings
 * - Focus on natural beauty and artistic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function FlowersPage() {
  const category = CATEGORIES.find(cat => cat.id === 'flowers');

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
                  水墨國畫創作展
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
                花卉畫是中國傳統繪畫中最具生命力的創作形式，將花鳥與自然景物完美結合。藝術家通過細膩的筆墨技法，捕捉花卉的姿態、色彩和生命力，表達對自然美的讚美與對生命的思考。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                花卉畫不僅展現了自然的美麗，更蘊含了深厚的文化象徵。不同的花卉代表著不同的品德和精神寄託，是中國文人畫中最富詩意和哲學意蘊的創作題材。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 花卉與鳥類的和諧搭配</li>
                  <li>• 細緻的花瓣和葉脈刻畫</li>
                  <li>• 生動的鳥類姿態表現</li>
                  <li>• 色彩與墨色的巧妙運用</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 季節性花卉的選擇</li>
                  <li>• 花鳥的構圖與布局</li>
                  <li>• 枝葉的穿插與層次</li>
                  <li>• 整體意境的營造</li>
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
                    src="/images/flowers-artwork-01.jpg"
                    alt="向日葵"
                    className="w-full h-auto object-cover rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    向日葵
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    向日葵以其金黃的花色和向陽的特性，成為了藝術創作中最受歡迎的題材之一。這件作品捕捉了向日葵盛開時的生動姿態，花瓣的層次感和中心花蕊的細節刻畫都展現了藝術家的精湛技法。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    作品背景中的綠葉和其他花卉創造了豐富的層次感，整體構圖充滿了生命力和陽光感。向日葵象徵著希望、忠誠和溫暖，是傳達積極生活態度的完美題材。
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
                  <li>• 花瓣的分層與透視表現</li>
                  <li>• 色彩的漸變與光影效果</li>
                  <li>• 花蕊細節的精細刻畫</li>
                  <li>• 背景與前景的空間關係</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  文化象徵
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  向日葵在東方文化中象徵著對光明的追求、堅定的信念和永不放棄的精神。其金黃的色彩代表著溫暖、希望和生命的活力，是表達積極人生態度的絕佳題材。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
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
                    src="/images/flowers-artwork-01.jpg"
                    alt="向日葵"
                    className="w-full h-auto object-cover rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    向日葵
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    向日葵以其金黃的花色和向陽的特性，成為了藝術創作中最受歡迎的題材之一。這件作品捕捉了向日葵盛開時的生動姿態，花瓣的層次感和中心花蕊的細節刻畫都展現了藝術家的精湛技法。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    作品背景中的綠葉和其他花卉創造了豐富的層次感，整體構圖充滿了生命力和陽光感。向日葵象徵著希望、忠誠和溫暖，是傳達積極生活態度的完美題材。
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
                  <li>• 花瓣的分層與透視表現</li>
                  <li>• 色彩的漸變與光影效果</li>
                  <li>• 花蕊細節的精細刻畫</li>
                  <li>• 背景與前景的空間關係</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  文化象徵
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  向日葵在東方文化中象徵著對光明的追求、堅定的信念和永不放棄的精神。其金黃的色彩代表著溫暖、希望和生命的活力，是表達積極人生態度的絕佳題材。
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
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'flowers')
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
            <p>© 2024 水墨國畫創作展 | 傳承東方藝術，創新筆墨之美</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
