/**
 * Ink Painting Gallery - Still Life Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase still life artworks
 * - Elegant presentation of everyday objects
 * - Focus on form, light, and artistic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function StillLifePage() {
  const category = CATEGORIES.find(cat => cat.id === 'still-life');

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
                靜物畫是中國傳統繪畫中一個重要的創作題材。藝術家通過對日常物品的細致觀察和表現，將平凡的事物轉化為藝術作品。無論是水果、蔬菜、花卉還是器物，每一件靜物都承載著藝術家對於生活的感悟和對於形式美的追求。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                靜物畫不僅考驗藝術家對於形體、光影和質感的理解，更是對於筆墨技法的深層運用。通過靜物畫，藝術家可以表達對於自然、生命和美的深刻思考。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 物體形體的準確把握</li>
                  <li>• 光影與質感的表現</li>
                  <li>• 色彩層次的豐富變化</li>
                  <li>• 構圖與空間的創意安排</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 靜物題材的選擇</li>
                  <li>• 物體之間的組合關係</li>
                  <li>• 背景環境的營造</li>
                  <li>• 整體意境的表達</li>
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
                    src="/images/still-life-artwork-01.png"
                    alt="蘋果靜物"
                    className="w-full max-w-md h-auto object-contain rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    蘋果靜物
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    這件作品以傳統水墨畫技法呈現蘋果與枝葉的靜物組合。藝術家運用精妙的筆墨層次，準確刻畫了蘋果的圓潤形體和光影變化。每一個蘋果都展現出不同的角度和光感，通過墨色的濃淡變化表現出物體的立體感和質感。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    背景中的枝葉以簡潔的筆觸表現，與前景的蘋果形成對比。整體構圖遵循傳統國畫的留白原則，充滿了寧靜致遠的意境。這件作品展現了藝術家對於日常事物的深層觀察和對於筆墨技法的精妙運用。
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
                  <li>• 物體形體的準確描繪</li>
                  <li>• 光影與陰影的表現</li>
                  <li>• 墨色濃淡的層次運用</li>
                  <li>• 背景與前景的空間關係</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  文化象徵
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  蘋果在東方文化中象徵著和平、健康和豐收。將蘋果以傳統水墨畫的形式呈現，體現了藝術家對於生活美好的祝願。這件作品通過對日常事物的藝術表現，傳達了對於自然和生命的敬畏。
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
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'still-life')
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
