import type { CSSProperties } from 'react';
import { Lock, Play, Search, ShieldCheck, Sparkles } from 'lucide-react';
import { Spark } from './Icons';

const WAVE = [36, 62, 48, 82, 54, 94, 66, 44, 76, 58, 88, 50, 68, 98, 60, 46, 78, 54, 86, 64, 42, 72, 56, 90, 48, 68, 40, 58];

const NAV_ITEMS = ['الرئيسية', 'المكتبة', 'المصحف', 'الأحاديث'];

const COVERS = [
  { className: 'tk-cover--emerald', category: 'تلاوة', title: 'الفاتحة', glyph: 'ق' },
  { className: 'tk-cover--indigo', category: 'نشيد', title: 'طلع البدر', glyph: 'ن' },
  { className: 'tk-cover--amber', category: 'أذان', title: 'الحرم', glyph: 'أ' },
];

/**
 * Tahbeer — Arabic-first by design, so this product preview always renders in RTL
 * Arabic regardless of the visitor's language. It mirrors Tahbeer's manuscript-inspired
 * palette: deep pine, warm parchment and muted gold.
 */
export function TahbeerMockup() {
  return (
    <div className="tk-mock" dir="rtl" lang="ar" aria-hidden="true">
      <div className="tk-browser">
        <div className="tk-chrome" dir="ltr">
          <span className="tk-dots">
            <i />
            <i />
            <i />
          </span>
          <span className="tk-address">
            <Lock />
            tahbeer.ghawadi.com
          </span>
          <span className="tk-chrome-tag">تحبير</span>
        </div>

        <div className="tk-page">
          <header className="tk-nav">
            <div className="tk-logo">
              <span className="tk-logo-mark">
                <Spark />
              </span>
              <b>تحبير</b>
              <small dir="ltr">Tahbeer</small>
            </div>
            <nav className="tk-links">
              {NAV_ITEMS.map((item, index) => (
                <span className={index === 0 ? 'is-active' : ''} key={item}>
                  {item}
                </span>
              ))}
            </nav>
            <span className="tk-search">
              <Search />
              <span>ابحث في المكتبة</span>
            </span>
          </header>

          <div className="tk-hero">
            <div className="tk-hero-copy">
              <span className="tk-kicker">
                <i />
                مكتبة صوتية منتقاة
              </span>
              <div className="tk-title">صوتٌ يُروى بإسناد</div>
              <p className="tk-sub">استمع، تتبّع الكلمات، وتحقّق من كل تسجيل.</p>
              <span className="tk-cta">
                استكشف المكتبة
                <span className="tk-cta-arrow">←</span>
              </span>
            </div>

            <div className="tk-covers">
              {COVERS.map((cover) => (
                <div className={`tk-cover ${cover.className}`} key={cover.category}>
                  <span className="tk-cover-star">
                    <Spark />
                  </span>
                  <span className="tk-cover-glyph">{cover.glyph}</span>
                  <span className="tk-cover-meta">
                    <em>{cover.category}</em>
                    <b>{cover.title}</b>
                  </span>
                  <span className="tk-cover-play">
                    <Play />
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="tk-library">
            <div className="tk-lib-head">
              <b>مختارات المكتبة</b>
              <span>عرض الكل ←</span>
            </div>
            <div className="tk-tracks">
              <div className="tk-track">
                <span className="tk-track-art tk-track-art--emerald">
                  <Spark />
                </span>
                <span className="tk-track-text">
                  <b>تلاوة عطرة · سورة الفاتحة</b>
                  <small>تلاوة · <span dir="ltr">05:38</span></small>
                </span>
                <span className="tk-track-badge">
                  <ShieldCheck />
                  موثّق
                </span>
              </div>
              <div className="tk-track tk-track--second">
                <span className="tk-track-art tk-track-art--indigo">
                  <Spark />
                </span>
                <span className="tk-track-text">
                  <b>نشيد · طلع البدر علينا</b>
                  <small>نشيد · <span dir="ltr">03:12</span></small>
                </span>
                <span className="tk-track-badge">
                  <ShieldCheck />
                  موثّق
                </span>
              </div>
            </div>
          </div>

          <div className="tk-player">
            <span className="tk-player-btn">
              <Play />
            </span>
            <span className="tk-player-info">
              <b>تلاوة عطرة · سورة الفاتحة</b>
              <small>مكتبة تحبير الصوتية</small>
            </span>
            <span className="tk-wave">
              {WAVE.map((height, index) => (
                <i
                  key={index}
                  style={{ '--h': `${height}%`, '--i': index } as CSSProperties}
                />
              ))}
            </span>
            <span className="tk-time" dir="ltr">
              02:14
            </span>
            <span className="tk-verified">
              <ShieldCheck />
              إسناد موثّق
            </span>
          </div>
        </div>
      </div>

      <div className="tk-float tk-float--verify">
        <span className="tk-float-icon">
          <ShieldCheck />
        </span>
        <span className="tk-float-text">
          <b>تم التحقق</b>
          <small>إسناد رقمي موثّق</small>
        </span>
      </div>

      <div className="tk-float tk-float--lyrics">
        <span className="tk-float-icon">
          <Sparkles />
        </span>
        <span className="tk-float-text">
          <b>كلمات متزامنة</b>
          <small>تتبع التلاوة كلمةً بكلمة</small>
        </span>
      </div>
    </div>
  );
}
