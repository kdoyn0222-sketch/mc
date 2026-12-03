import React, { useEffect, useMemo, useState } from 'react';
import {
  ActiveTimePeriod,
  ComparisonEntry,
  MenuItem,
  StoreLocation,
  TimeZoneMode,
} from './types/menu';
import { SIGNATURE_SEVEN_BURGERS } from './data/menuData';
import { STORE_LOCATIONS } from './data/storeData';
import { Header, GoldenArchesLogo } from './components/Header';
import { SmartToolbar } from './components/SmartToolbar';
import { HeroStage, HeroVisualMode } from './components/HeroStage';
import { QuickFinderMatcher } from './components/QuickFinderMatcher';
import { MenuCatalog } from './components/MenuCatalog';
import { BurgerDetailModal } from './components/BurgerDetailModal';
import { CompareDrawer } from './components/CompareDrawer';
import { BestBurgerAndDelivery } from './components/BestBurgerAndDelivery';
import { StoreLocatorModal } from './components/StoreLocatorModal';

function detectLocalPeriod(now: Date): ActiveTimePeriod {
  const minutes = now.getHours() * 60 + now.getMinutes();
  if (minutes >= 240 && minutes < 630) return 'mcmorning';
  if (minutes >= 630 && minutes < 840) return 'mclunch';
  return 'regular';
}

function formatClock(now: Date): string {
  return now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit', hour12: false });
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [timeZoneMode, setTimeZoneMode] = useState<TimeZoneMode>('auto');
  const [orderableOnly, setOrderableOnly] = useState(false);
  const [easyReadMode, setEasyReadMode] = useState(false);

  const [activeBurger, setActiveBurger] = useState<MenuItem>(SIGNATURE_SEVEN_BURGERS[0]);
  const [heroVisualMode, setHeroVisualMode] = useState<HeroVisualMode>('2d');

  const [activeStore, setActiveStore] = useState<StoreLocation>(STORE_LOCATIONS[0]);
  const [storeLocatorOpen, setStoreLocatorOpen] = useState(false);

  const [detailModalItem, setDetailModalItem] = useState<MenuItem | null>(null);
  const [compareDrawerOpen, setCompareDrawerOpen] = useState(false);
  const [compareEntries, setCompareEntries] = useState<ComparisonEntry[]>([]);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);

  const activePeriod: ActiveTimePeriod = useMemo(() => {
    if (timeZoneMode === 'auto') return detectLocalPeriod(now);
    return timeZoneMode;
  }, [timeZoneMode, now]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const headerOffset = 80;
    const elementPosition = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, elementPosition - headerOffset),
      behavior: 'smooth',
    });
  };

  const handleViewIn3D = (item: MenuItem) => {
    setDetailModalItem(null);
    setActiveBurger(item);
    setHeroVisualMode('3d');
    setTimeout(() => scrollToSection('signature-hero'), 60);
  };

  const handleToggleCompare = (item: MenuItem) => {
    setCompareEntries((prev) => {
      const existing = prev.find(
        (e) => e.itemId === item.id && e.customizationsSummary === '공식 기본 레시피'
      );
      if (existing) {
        return prev.filter((e) => e.uid !== existing.uid);
      }
      const isMcLunch =
        activePeriod === 'mclunch' && !!item.priceMcLunch && activeStore.mcLunchAvailable;
      const newEntry: ComparisonEntry = {
        uid: `${item.id}-std-${Date.now()}`,
        itemId: item.id,
        name: item.name,
        mealType: isMcLunch ? 'mclunch' : 'single',
        portionLevel: item.portionLevel,
        weightGrams: item.nutrition.weightGrams,
        calories: item.nutrition.calories,
        protein: item.nutrition.protein,
        sodium: item.nutrition.sodium,
        saturatedFat: item.nutrition.saturatedFat,
        sugar: item.nutrition.sugar,
        price: isMcLunch && item.priceMcLunch ? item.priceMcLunch : item.priceSingle,
        customizationsSummary: '공식 기본 레시피',
        category: item.category,
      };
      if (prev.length >= 2) {
        return [prev[1], newEntry];
      }
      return [...prev, newEntry];
    });
  };

  const handleAddCustomizedToCompare = (entry: ComparisonEntry) => {
    setCompareEntries((prev) => {
      if (prev.length >= 2) {
        return [prev[1], entry];
      }
      return [...prev, entry];
    });
  };

  const comparedItemIds = useMemo(
    () => compareEntries.map((e) => e.itemId),
    [compareEntries]
  );

  return (
    <div
      className={`min-h-screen w-full overflow-x-clip bg-[#F8F6F2] text-[#1E1E1E] pb-16 sm:pb-0 ${
        easyReadMode ? 'easy-read-active' : ''
      }`}
    >
      <Header
        activeStore={activeStore}
        compareCount={compareEntries.length}
        easyReadMode={easyReadMode}
        onToggleEasyRead={() => setEasyReadMode((prev) => !prev)}
        onOpenStoreLocator={() => setStoreLocatorOpen(true)}
        onOpenCompareDrawer={() => setCompareDrawerOpen((prev) => !prev)}
        onOrderNow={() => setDetailModalItem(activeBurger)}
        onNavigateSection={scrollToSection}
      />

      <main className="w-full overflow-x-clip">
        <div
          role="note"
          aria-label="비공식 학생 과제 안내"
          className="pt-16 md:pt-20 bg-[#181818] text-white/90 border-b border-white/10"
        >
          <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs">
            <p className="font-bold text-[#FFBC0D] keep-all">
              학생 과제용 가상 페이지 · 공식 아님 (한국맥도날드와 무관한 학습용 프로젝트)
            </p>
            <p className="text-white/70 keep-all">
              영양성분 출처: 한국맥도날드 공식 홈페이지(mcdonalds.co.kr) 공개 영양성분표 참고
            </p>
          </div>
        </div>

        <SmartToolbar
          timeZoneMode={timeZoneMode}
          activePeriod={activePeriod}
          detectedTimeLabel={formatClock(now)}
          orderableOnly={orderableOnly}
          easyReadMode={easyReadMode}
          onChangeTimeZoneMode={setTimeZoneMode}
          onToggleOrderableOnly={() => setOrderableOnly((prev) => !prev)}
          onToggleEasyRead={() => setEasyReadMode((prev) => !prev)}
        />

        <HeroStage
          activeBurger={activeBurger}
          visualMode={heroVisualMode}
          activeStore={activeStore}
          activePeriod={activePeriod}
          easyReadMode={easyReadMode}
          isCompared={comparedItemIds.includes(activeBurger.id)}
          onSelectBurger={setActiveBurger}
          onChangeVisualMode={setHeroVisualMode}
          onOpenDetailModal={setDetailModalItem}
          onToggleCompare={handleToggleCompare}
        />

        <QuickFinderMatcher
          easyReadMode={easyReadMode}
          onViewIn3D={handleViewIn3D}
          onOpenDetailModal={setDetailModalItem}
        />

        <MenuCatalog
          activePeriod={activePeriod}
          activeStore={activeStore}
          orderableOnly={orderableOnly}
          easyReadMode={easyReadMode}
          comparedIds={comparedItemIds}
          onOpenDetailModal={setDetailModalItem}
          onToggleCompare={handleToggleCompare}
        />

        <BestBurgerAndDelivery
          activeStore={activeStore}
          easyReadMode={easyReadMode}
          onOpenStoreLocator={() => setStoreLocatorOpen(true)}
          onScrollToCatalog={() => scrollToSection('menu-catalog')}
        />
      </main>

      <footer className="bg-[#151515] text-white/70 border-t border-white/10 py-10">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-3">
              <GoldenArchesLogo className="w-7 h-6 shrink-0 mt-0.5" />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-display text-sm font-bold text-white keep-all">
                    맥도날드 코리아 시그니처 메뉴 &amp; 매장 찾기
                  </p>
                  <span className="px-2 py-0.5 rounded bg-[#FFBC0D]/15 border border-[#FFBC0D]/40 text-[#FFBC0D] text-[11px] font-bold keep-all">
                    학생 과제용 가상 페이지 · 공식 아님
                  </span>
                </div>
                <p className="text-xs text-white/65 mt-1.5 leading-relaxed keep-all">
                  본 웹사이트는 교육 및 학생 과제용으로 제작된 비공식 가상 페이지이며, 한국맥도날드(McDonald&apos;s Korea)와 제휴하거나 승인받은 공식 사이트가 아닙니다.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection('signature-hero')}
                className="hover:text-[#FFBC0D] cursor-pointer whitespace-nowrap"
              >
                시그니처 7종
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('quick-finder')}
                className="hover:text-[#FFBC0D] cursor-pointer whitespace-nowrap"
              >
                버거 뽑기
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('menu-catalog')}
                className="hover:text-[#FFBC0D] cursor-pointer whitespace-nowrap"
              >
                전체 메뉴
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('best-burger-story')}
                className="hover:text-[#FFBC0D] cursor-pointer whitespace-nowrap"
              >
                베스트 버거
              </button>
              <button
                type="button"
                onClick={() => setStoreLocatorOpen(true)}
                className="hover:text-[#FFBC0D] cursor-pointer whitespace-nowrap"
              >
                매장 찾기
              </button>
            </div>
          </div>

          {/* Credits: 내가 한 일 · AI가 한 일 · 출처 · AI 생성 이미지 표시 */}
          <div className="pt-5 border-t border-white/10 space-y-3">
            <h2 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#FFBC0D]">
              Credits
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs leading-relaxed keep-all">
              <div className="min-w-0 rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-white">내가 한 일</p>
                <p className="text-white/65">
                  프로젝트 주제 및 화면 기능 기획, 한국맥도날드 실제 레시피·추가 토핑 불가 규정 검수, 랜덤 버거 뽑기·한글화·모바일 반응형·GitHub Pages 배포 개선 요청 및 검수
                </p>
              </div>
              <div className="min-w-0 rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-white">AI가 한 일</p>
                <p className="text-white/65">
                  React + TypeScript 기반 웹 UI 설계 및 구현, 2D 일러스트·3D 분해 뷰 SVG 제작, 영양 계산기·매장 찾기·모바일 반응형 수정 및 배포 워크플로 구성
                </p>
              </div>
              <div className="min-w-0 rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-white">출처</p>
                <p className="text-white/65">
                  메뉴·레시피·영양성분·알레르기·매장 정보는 한국맥도날드 공식 홈페이지(mcdonalds.co.kr) 공개 자료를 참고했습니다. (학생 과제용 가상 페이지 · 공식 아님)
                </p>
              </div>
              <div className="min-w-0 rounded-xl bg-white/5 border border-white/10 p-3.5 space-y-1">
                <p className="font-bold text-white">AI로 만든 이미지 표시</p>
                <p className="text-white/65">
                  페이지 내 사용된 실물 버거 사진, 베스트 버거 그릴 사진, 맥딜리버리 테이블 사진, 해피밀 토이 사진 등 4장의 사진은 모두 AI로 생성한 이미지입니다.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 text-xs text-white/55 space-y-1.5 leading-relaxed keep-all">
            <p>
              <strong className="text-white/80">영양성분 및 메뉴 출처:</strong>{' '}
              한국맥도날드 공식 홈페이지(mcdonalds.co.kr) 공개 영양성분표 및 알레르기 유발 물질 안내 기준을 참고하여 작성했습니다. 재료 제외 시 계산되는 열량·나트륨 증감치와 포만감 지수는 학습용 추정 참고치이며 실제와 다를 수 있습니다.
            </p>
            <p>
              <strong className="text-white/80">저작권 및 면책 안내:</strong>{' '}
              페이지에 인용된 브랜드 로고, 메뉴명, 매장 정보의 권리는 모두 각 원저작권자(McDonald&apos;s Corporation / 한국맥도날드)에 있으며, 비상업적 학생 과제 시연 목적으로만 사용되었습니다. 매장별 혼잡도, 대기시간, 해피밀 재고, M오더 주문 기능은 실제 매장 시스템과 연동되지 않은 가상 시뮬레이션입니다.
            </p>
          </div>
        </div>
      </footer>

      {detailModalItem && (
        <BurgerDetailModal
          item={detailModalItem}
          activePeriod={activePeriod}
          activeStore={activeStore}
          easyReadMode={easyReadMode}
          onClose={() => setDetailModalItem(null)}
          onViewIn3D={handleViewIn3D}
          onAddCustomizedToCompare={handleAddCustomizedToCompare}
        />
      )}

      <CompareDrawer
        open={compareDrawerOpen}
        entries={compareEntries}
        onClose={() => setCompareDrawerOpen(false)}
        onRemoveEntry={(uid) =>
          setCompareEntries((prev) => prev.filter((e) => e.uid !== uid))
        }
        onClearAll={() => setCompareEntries([])}
      />

      <StoreLocatorModal
        open={storeLocatorOpen}
        activeStore={activeStore}
        onClose={() => setStoreLocatorOpen(false)}
        onSelectPreferredStore={setActiveStore}
      />
    </div>
  );
}
