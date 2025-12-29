/**
 * Ink Painting Gallery - Home Page
 * Design Philosophy: Eastern Zen Minimalism
 * - Large whitespace to focus on content
 * - Black, white, gray color palette
 * - Elegant typography with classical Chinese fonts
 * - Subtle transitions and hover effects
 */

import { Link } from 'wouter';
import { CATEGORIES } from '@/lib/categories';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header with Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="container py-4 md:py-6">
          <div className="flex items-center justify-between">
            <Link href="/">
              <a className="text-lg md:text-2xl font-serif font-bold text-foreground hover:text-accent transition-colors">
                水墨國畫創作展廊
              </a>
            </Link>
            <nav className="hidden md:flex items-center gap-0.5 overflow-x-auto">
              {CATEGORIES.map((category: typeof CATEGORIES[number]) => (
                <Link key={category.id} href={`/${category.slug}`}>
                  <a className="nav-link text-sm">
                    {category.name}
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

      {/* Hero Section */}
      <section className="relative py-12 md:py-20 overflow-hidden">
        <div className="absolute inset-0 ink-wash opacity-50"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent"></div>
        
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-6 order-2 md:order-1">
              <div className="space-y-3">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-foreground leading-tight">
                  水墨丹青
                </h1>
                <div className="accent-line w-12"></div>
              </div>
              <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
                傳承千年的東方藝術，以筆墨為媒介，在宣紙上揮灑意境。每一筆每一畫，都承載著對自然的觀察與對生命的思考。
              </p>
              <p className="text-sm md:text-base text-foreground/60">
                探索十大創作類別，感受水墨國畫的無窮魅力。
              </p>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-64 md:h-80 lg:h-96 order-1 md:order-2">
              <img
                src="/images/hero-ink-mountains.png"
                alt="水墨山水"
                className="w-full h-full object-cover rounded-sm shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="ink-divider"></div>

      {/* Categories Grid */}
      <section className="py-12 md:py-20">
        <div className="container">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-2">
              創作類別
            </h2>
            <div className="accent-line w-8"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6">
            {CATEGORIES.map((category: typeof CATEGORIES[number]) => (
              <Link key={category.id} href={`/${category.slug}`}>
                <a className="group">
                  <div className="ink-card h-full cursor-pointer">
                    <div className="flex items-start gap-3 h-full flex-col">
                      <div className="text-3xl md:text-4xl group-hover:scale-110 transition-transform duration-300">
                        {category.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg md:text-xl font-serif font-bold text-foreground mb-1 md:mb-2">
                          {category.name}
                        </h3>
                        <p className="text-xs md:text-sm text-foreground/60">
                          {category.description}
                        </p>
                      </div>
                      <div className="text-xs text-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        查看更多 →
                      </div>
                    </div>
                  </div>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="ink-divider"></div>

      {/* About Section */}
      <section className="py-12 md:py-20 ink-wash">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
              關於水墨國畫
            </h2>
            <div className="accent-line w-8 mx-auto"></div>
            <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
              水墨國畫是中國傳統藝術的瑰寶，以其獨特的筆墨韻味和意境表現著藝術家的精神世界。本展廊匯集了十大創作類別，展現水墨藝術的多元魅力，從壯闊的山水到細膩的花鳥，從人物到靜物，每一件作品都是對傳統藝術的致敬與創新。
            </p>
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
