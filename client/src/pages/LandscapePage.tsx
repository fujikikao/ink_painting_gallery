/**
 * Ink Painting Gallery - Landscape Category Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Showcase landscape artworks
 * - Elegant presentation of paintings
 * - Focus on visual beauty and artistic expression
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';
import { ChevronLeft } from 'lucide-react';

export default function LandscapePage() {
  const category = CATEGORIES.find(cat => cat.id === 'landscape');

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
                山水畫是中國傳統繪畫中最具代表性的藝術形式，融合了對自然的深刻觀察與藝術家的精神追求。通過筆墨的運用，山水畫家創作出了無數令人讚嘆的作品，展現了大自然的壯闊與詩意。
              </p>
              <p className="text-foreground/70 leading-relaxed">
                山水畫強調「意境」的表現，不僅描繪自然景觀，更傳達了藝術家對於宇宙、人生的哲學思考。每一筆每一畫都蘊含著深厚的文化內涵和藝術修養。
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  藝術特色
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 以山、水、樹木為主要題材</li>
                  <li>• 強調空間感和意境表現</li>
                  <li>• 運用遠近法和透視技巧</li>
                  <li>• 黑白灰的層次變化豐富</li>
                </ul>
              </div>

              <div className="ink-card">
                <h3 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作要素
                </h3>
                <ul className="space-y-2 text-sm text-foreground/70">
                  <li>• 山峰的構圖與布局</li>
                  <li>• 水流的表現與意象</li>
                  <li>• 樹木和植被的描繪</li>
                  <li>• 雲霧和光影的營造</li>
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
                    src="/images/landscape-artwork-01.jpg"
                    alt="古建築與山水"
                    className="w-full h-auto object-cover rounded-sm"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-3">
                    古建築與山水
                  </h3>
                  <p className="text-foreground/70 leading-relaxed mb-4">
                    這件作品巧妙地將古代建築與自然山水相結合，展現了傳統文化與自然和諧共存的理想。前景的古橋、亭台樓閣與後景的遠山相呼應，創造出深遠的空間感。左側的竹子和樹木增添了生氣，整體構圖平衡而富有詩意。
                  </p>
                  <p className="text-foreground/70 leading-relaxed">
                    藝術家運用細膩的筆墨技法，通過不同的墨色濃淡變化來表現空間的遠近，展現了高超的繪畫功力。這件作品體現了中國傳統山水畫中「天人合一」的哲學思想。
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
                  <li>• 使用多層次的墨色表現距離感</li>
                  <li>• 細緻的線條勾勒建築結構</li>
                  <li>• 柔和的筆觸描繪自然景物</li>
                  <li>• 留白的運用營造空間感</li>
                </ul>
              </div>

              <div className="ink-card">
                <h4 className="text-lg font-serif font-bold text-foreground mb-3">
                  創作背景
                </h4>
                <p className="text-sm text-foreground/70 leading-relaxed">
                  這類融合建築與自然的山水畫作品，常見於中國古代文人畫中。藝術家通過描繪人文景觀與自然風景的融合，表達了對傳統文化與自然美的深刻理解。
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
            {CATEGORIES.filter((cat: typeof CATEGORIES[number]) => cat.id !== 'landscape')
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
