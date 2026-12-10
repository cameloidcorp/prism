import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Bookmark, BookmarkCheck, Info, X, ArrowUpRight, ChevronUp, ChevronDown,
  RotateCcw, Share2, Trash2, Check,
} from 'lucide-react'
import { ITEMS, CATEGORIES, type FeedItem } from './data/items'

const ACCENT = '#ee9833'
const SAVED_KEY = 'prism-saved-v2'
const DELETED_KEY = 'prism-deleted-v1'
const FEED_URL = './data/feed.json'

interface DailyFeed {
  updated: string
  items: FeedItem[]
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

// Saved visuals are stored as full items so they survive the daily rotation.
const loadSaved = () => loadJson<FeedItem[]>(SAVED_KEY, [])
// Deletion is exclusively the owner's action; the collector never prunes.
const loadDeleted = () => loadJson<string[]>(DELETED_KEY, [])

function fmtDay(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short',
  })
}

export default function App() {
  const [category, setCategory] = useState<string>('All')
  const [savedItems, setSavedItems] = useState<FeedItem[]>(loadSaved)
  const [deletedIds, setDeletedIds] = useState<string[]>(loadDeleted)
  const [view, setView] = useState<'feed' | 'saved'>('feed')
  const [index, setIndex] = useState(0)
  const [detail, setDetail] = useState<FeedItem | null>(null)
  const [hasScrolled, setHasScrolled] = useState(false)
  const [daily, setDaily] = useState<DailyFeed | null>(null)
  const [selectedDay, setSelectedDay] = useState<string | null>(null)
  const [daySheetOpen, setDaySheetOpen] = useState(false)
  const [manageOpen, setManageOpen] = useState(false)
  const [manageSel, setManageSel] = useState<string[]>([])
  const [confirmDay, setConfirmDay] = useState<string | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const feedRef = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  const showToast = useCallback((msg: string) => {
    setToast(msg)
    if (toastTimer.current) clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2500)
  }, [])

  // Load the daily collected feed; bundled samples are the offline fallback.
  useEffect(() => {
    let cancelled = false
    fetch(FEED_URL)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`feed ${r.status}`))))
      .then((d: DailyFeed) => {
        if (!cancelled && d.items?.length) setDaily(d)
      })
      .catch(() => { /* keep bundled samples */ })
    return () => { cancelled = true }
  }, [])

  const allItems = useMemo(() => {
    const base = daily?.items?.length ? daily.items : ITEMS
    const todayIso = new Date().toISOString().slice(0, 10)
    const withDates = base.map((i) => ({ ...i, date: i.date ?? todayIso }))
    return withDates.filter((i) => !deletedIds.includes(i.id))
  }, [daily, deletedIds])

  // Days available in the archive, newest first.
  const days = useMemo(
    () => [...new Set(allItems.map((i) => i.date!))].sort().reverse(),
    [allItems],
  )
  const currentDay = useMemo(
    () => (selectedDay && days.includes(selectedDay) ? selectedDay : days[0]),
    [selectedDay, days],
  )
  const dayItems = useMemo(
    () => allItems.filter((i) => i.date === currentDay),
    [allItems, currentDay],
  )
  // Only show category chips that actually have visuals on the selected day.
  const activeCategories = useMemo(
    () => CATEGORIES.filter((c) => dayItems.some((i) => i.category === c)),
    [dayItems],
  )
  useEffect(() => {
    if (category !== 'All' && !activeCategories.includes(category as (typeof CATEGORIES)[number])) {
      setCategory('All')
    }
  }, [activeCategories, category])

  const feed = useMemo(
    () => (category === 'All' ? dayItems : dayItems.filter((i) => i.category === category)),
    [category, dayItems],
  )
  const savedIds = useMemo(() => savedItems.map((i) => i.id), [savedItems])

  const toggleSave = useCallback((id: string) => {
    setSavedItems((prev) => {
      const next = prev.some((s) => s.id === id)
        ? prev.filter((s) => s.id !== id)
        : [...prev, allItems.find((i) => i.id === id)!].filter(Boolean)
      try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
  }, [allItems])

  const deleteItems = useCallback((ids: string[]) => {
    if (!ids.length) return
    setDeletedIds((prev) => {
      const next = [...new Set([...prev, ...ids])]
      try { localStorage.setItem(DELETED_KEY, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
    // deleting also unsaves
    setSavedItems((prev) => {
      const next = prev.filter((s) => !ids.includes(s.id))
      try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)) } catch { /* ignore */ }
      return next
    })
    setDetail((d) => (d && ids.includes(d.id) ? null : d))
    showToast(ids.length === 1 ? 'Visual deleted' : `Deleted ${ids.length} visuals`)
  }, [showToast])

  const shareItem = useCallback(async (item: FeedItem) => {
    const payload = {
      title: item.title,
      text: `${item.title} — ${item.source}`,
      url: item.sourceUrl,
    }
    // Prefer sharing the visual itself when the platform supports files.
    try {
      const res = await fetch(item.image)
      const blob = await res.blob()
      const ext = blob.type.includes('png') ? 'png' : 'jpg'
      const file = new File([blob], `prism-${item.id.slice(0, 24)}.${ext}`, { type: blob.type })
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ ...payload, files: [file] })
        return
      }
    } catch { /* fall through to link share */ }
    try {
      await navigator.share(payload)
      return
    } catch (e) {
      if ((e as DOMException)?.name === 'AbortError') return
    }
    try {
      await navigator.clipboard.writeText(`${item.title} — ${item.sourceUrl}`)
      showToast('Link copied to clipboard')
    } catch { /* clipboard unavailable */ }
  }, [showToast])

  const pickCategory = useCallback((c: string) => {
    setCategory(c)
    setView('feed')
    setIndex(0)
    feedRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const pickDay = useCallback((d: string) => {
    setSelectedDay(d)
    setCategory('All')
    setView('feed')
    setIndex(0)
    setDaySheetOpen(false)
    setConfirmDay(null)
    feedRef.current?.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [])

  const onFeedScroll = useCallback(() => {
    const el = feedRef.current
    if (!el) return
    if (el.scrollTop > 10) setHasScrolled(true)
    const i = Math.round(el.scrollTop / el.clientHeight)
    setIndex(Math.max(0, Math.min(i, feed.length - 1)))
  }, [feed.length])

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDetail(null)
        setDaySheetOpen(false)
        setManageOpen(false)
        return
      }
      if (detail || view !== 'feed' || daySheetOpen || manageOpen) return
      const el = feedRef.current
      if (!el) return
      if (e.key === 'ArrowDown') el.scrollBy({ top: el.clientHeight, behavior: 'smooth' })
      if (e.key === 'ArrowUp') el.scrollBy({ top: -el.clientHeight, behavior: 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [detail, view, daySheetOpen, manageOpen])

  const progress = feed.length ? (index + 1) / feed.length : 0
  const feedDate = currentDay
    ? fmtDay(currentDay)
    : new Date().toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })
  const isToday = currentDay === days[0]

  return (
    <div className="font-ui h-[100dvh] w-full overflow-hidden bg-[#0b0c0c] text-[#f9fafa]">
      {/* progress bar */}
      <div className="fixed inset-x-0 top-0 z-40 h-[2px] bg-white/10">
        <div
          className="h-full transition-[width] duration-300 ease-out"
          style={{ width: `${progress * 100}%`, background: ACCENT }}
        />
      </div>

      {/* top bar */}
      <header className="fixed inset-x-0 top-0 z-30 bg-gradient-to-b from-black/85 via-black/55 to-transparent pb-5 pt-[max(env(safe-area-inset-top),0.75rem)]">
        <div className="flex items-end justify-between px-4">
          <div className="flex items-baseline gap-2.5">
            <span className="text-[19px] font-bold tracking-[0.22em]">PRISM</span>
            <span className="hidden text-[10px] uppercase tracking-[0.18em] text-white/45 min-[380px]:inline">
              News in visuals
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => { setDaySheetOpen(true); setConfirmDay(null) }}
              aria-label="Browse days"
              aria-expanded={daySheetOpen}
              className="mr-1 flex h-8 items-center gap-1 whitespace-nowrap rounded-full border border-white/15 bg-black/30 px-3 text-[10px] uppercase tracking-[0.14em] text-white/60 backdrop-blur-sm transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
            >
              {feedDate}
              {!isToday && <span className="text-[9px]" style={{ color: ACCENT }}>archive</span>}
              <ChevronDown size={12} strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label={view === 'saved' ? 'Back to feed' : `Saved visuals (${savedIds.length})`}
              onClick={() => setView(view === 'saved' ? 'feed' : 'saved')}
              className="relative flex h-11 w-11 items-center justify-center rounded-full text-white/85 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
            >
              {view === 'saved'
                ? <RotateCcw size={20} strokeWidth={1.8} />
                : <Bookmark size={20} strokeWidth={1.8} />}
              {view === 'feed' && savedIds.length > 0 && (
                <span
                  className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[9px] font-bold text-black"
                  style={{ background: ACCENT }}
                >
                  {savedIds.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* category chips */}
        <nav
          aria-label="Categories"
          className="no-scrollbar mt-2 flex gap-2 overflow-x-auto px-4 pb-1"
        >
          {['All', ...activeCategories].map((c) => {
            const active = view === 'feed' && category === c
            return (
              <button
                key={c}
                type="button"
                onClick={() => pickCategory(c)}
                aria-pressed={active}
                className={`h-11 shrink-0 whitespace-nowrap rounded-full border px-4 text-[12.5px] font-medium tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833] ${
                  active
                    ? 'border-transparent text-black'
                    : 'border-white/20 bg-black/30 text-white/75 backdrop-blur-sm hover:border-white/45 hover:text-white'
                }`}
                style={active ? { background: ACCENT } : undefined}
              >
                {c}
              </button>
            )
          })}
        </nav>
      </header>

      {/* feed */}
      {view === 'feed' && (
        <main
          ref={feedRef}
          onScroll={onFeedScroll}
          className="feed-snap no-scrollbar h-[100dvh] snap-y snap-mandatory overflow-y-scroll"
          aria-label="Visual news feed"
        >
          {feed.length === 0 && (
            <div className="flex h-[100dvh] flex-col items-center justify-center px-8 text-center">
              <p className="font-display text-[22px]">No visuals for this day</p>
              <p className="mt-2 text-[13.5px] text-white/55">
                The next collection runs tomorrow morning.
              </p>
            </div>
          )}
          {feed.map((item, i) => (
            <FeedCard
              key={item.id}
              item={item}
              position={i}
              total={feed.length}
              saved={savedIds.includes(item.id)}
              eager={i < 2}
              showHint={i === 0 && !hasScrolled && !detail}
              onToggleSave={() => toggleSave(item.id)}
              onOpenDetail={() => setDetail(item)}
              onShare={() => shareItem(item)}
            />
          ))}
        </main>
      )}

      {/* saved view */}
      {view === 'saved' && (
        <main className="no-scrollbar h-[100dvh] overflow-y-auto px-4 pb-10 pt-[calc(max(env(safe-area-inset-top),0.75rem)+7.5rem)]">
          <h1 className="font-display text-[26px] leading-tight">
            Saved visuals
            <span className="ml-2 align-middle text-[13px] font-ui text-white/45">
              {savedItems.length}
            </span>
          </h1>
          {savedItems.length === 0 ? (
            <div className="mt-16 flex flex-col items-center text-center">
              <Bookmark size={28} strokeWidth={1.5} className="text-white/30" />
              <p className="mt-4 max-w-[26ch] text-[14px] leading-relaxed text-white/55">
                Nothing saved yet. Tap the bookmark on any visual to keep it here.
              </p>
              <button
                type="button"
                onClick={() => setView('feed')}
                className="mt-6 h-11 rounded-full px-5 text-[13px] font-semibold text-black transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
                style={{ background: ACCENT }}
              >
                Back to the feed
              </button>
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-2 gap-3">
              {savedItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDetail(item)}
                  className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-white/5 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
                >
                  <CardImage item={item} eager={false} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-3 pt-8">
                    <span
                      className="text-[9px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: ACCENT }}
                    >
                      {item.category}
                    </span>
                    <p className="font-display mt-0.5 line-clamp-2 text-[13.5px] leading-snug">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </main>
      )}

      {/* day browser sheet */}
      {daySheetOpen && (
        <Sheet onClose={() => setDaySheetOpen(false)} label="Browse days">
          <h2 className="font-display px-5 pt-1 text-[22px]">Browse by day</h2>
          <p className="px-5 pt-1 text-[12px] text-white/50">
            Nothing is ever removed automatically — the full archive stays here.
          </p>
          <div className="no-scrollbar mt-3 overflow-y-auto px-3 pb-[max(env(safe-area-inset-bottom),1rem)]">
            {days.map((d) => {
              const count = allItems.filter((i) => i.date === d).length
              const active = d === currentDay
              const confirming = confirmDay === d
              return (
                <div
                  key={d}
                  className={`flex items-center gap-2 rounded-xl px-2 py-1 ${active ? 'bg-white/5' : ''}`}
                >
                  <button
                    type="button"
                    onClick={() => pickDay(d)}
                    className="flex h-12 flex-1 items-center justify-between gap-3 rounded-lg px-2 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ee9833]"
                  >
                    <span className="flex items-center gap-2.5 text-[14.5px]">
                      {fmtDay(d)}
                      {d === days[0] && (
                        <span
                          className="rounded-full px-2 py-[2px] text-[9px] font-bold uppercase tracking-[0.12em] text-black"
                          style={{ background: ACCENT }}
                        >
                          Latest
                        </span>
                      )}
                    </span>
                    <span className="flex items-center gap-2 text-[11px] text-white/45">
                      {count} visual{count === 1 ? '' : 's'}
                      {active && <Check size={15} style={{ color: ACCENT }} />}
                    </span>
                  </button>
                  <button
                    type="button"
                    aria-label={confirming ? `Confirm delete all visuals from ${fmtDay(d)}` : `Delete all visuals from ${fmtDay(d)}`}
                    onClick={() => {
                      if (confirming) {
                        deleteItems(allItems.filter((i) => i.date === d).map((i) => i.id))
                        setConfirmDay(null)
                      } else {
                        setConfirmDay(d)
                      }
                    }}
                    className={`flex h-9 shrink-0 items-center gap-1 rounded-full px-2.5 text-[10px] font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833] ${
                      confirming
                        ? 'bg-red-500/90 text-white'
                        : 'text-white/40 hover:text-white'
                    }`}
                  >
                    <Trash2 size={15} strokeWidth={1.9} />
                    {confirming && 'Confirm'}
                  </button>
                </div>
              )
            })}
            <button
              type="button"
              onClick={() => { setManageOpen(true); setManageSel([]) }}
              className="mb-1 mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 text-[13px] font-semibold text-white/80 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
            >
              <Trash2 size={15} strokeWidth={1.9} />
              Select visuals to delete…
            </button>
          </div>
        </Sheet>
      )}

      {/* bulk-delete manager */}
      {manageOpen && (
        <Sheet onClose={() => setManageOpen(false)} label="Select visuals to delete" tall>
          <div className="flex items-center justify-between px-5 pt-1">
            <h2 className="font-display text-[22px]">
              {fmtDay(currentDay ?? '')}
              <span className="ml-2 align-middle text-[13px] font-ui text-white/45">
                {manageSel.length} selected
              </span>
            </h2>
            <button
              type="button"
              onClick={() => setManageSel(
                manageSel.length === dayItems.length ? [] : dayItems.map((i) => i.id),
              )}
              className="text-[12px] font-semibold uppercase tracking-wide text-white/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ee9833]"
            >
              {manageSel.length === dayItems.length ? 'Clear' : 'Select all'}
            </button>
          </div>
          <div className="no-scrollbar mt-3 grid flex-1 grid-cols-2 content-start gap-3 overflow-y-auto px-5">
            {dayItems.map((item) => {
              const sel = manageSel.includes(item.id)
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={sel}
                  onClick={() => setManageSel((prev) =>
                    prev.includes(item.id) ? prev.filter((s) => s !== item.id) : [...prev, item.id],
                  )}
                  className={`relative aspect-[3/4] overflow-hidden rounded-xl text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833] ${
                    sel ? 'ring-2 ring-red-500' : 'ring-1 ring-white/10'
                  }`}
                >
                  <CardImage item={item} eager={false} />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-2.5 pt-8">
                    <p className="font-display line-clamp-2 text-[12.5px] leading-snug">{item.title}</p>
                  </div>
                  <span
                    className={`absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full border ${
                      sel ? 'border-red-500 bg-red-500 text-white' : 'border-white/50 bg-black/50'
                    }`}
                  >
                    {sel && <Check size={14} strokeWidth={3} />}
                  </span>
                </button>
              )
            })}
          </div>
          <div className="flex gap-3 px-5 pb-[max(env(safe-area-inset-bottom),1rem)] pt-3">
            <button
              type="button"
              onClick={() => { deleteItems(manageSel); setManageOpen(false); setManageSel([]) }}
              disabled={manageSel.length === 0}
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-red-500 text-[13.5px] font-semibold text-white transition-opacity disabled:opacity-30 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
            >
              <Trash2 size={16} />
              Delete {manageSel.length > 0 ? `(${manageSel.length})` : ''}
            </button>
            <button
              type="button"
              onClick={() => setManageOpen(false)}
              className="flex h-12 w-24 items-center justify-center rounded-full border border-white/20 text-[13px] font-semibold text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
            >
              Cancel
            </button>
          </div>
        </Sheet>
      )}

      {/* detail sheet */}
      {detail && (
        <DetailSheet
          item={detail}
          saved={savedIds.includes(detail.id)}
          onToggleSave={() => toggleSave(detail.id)}
          onShare={() => shareItem(detail)}
          onDelete={() => deleteItems([detail.id])}
          onClose={() => setDetail(null)}
        />
      )}

      {/* toast */}
      {toast && (
        <div className="fixed inset-x-0 bottom-[max(env(safe-area-inset-bottom),1.5rem)] z-[60] flex justify-center">
          <span className="rounded-full bg-white/90 px-4 py-2 text-[12.5px] font-semibold text-black shadow-lg">
            {toast}
          </span>
        </div>
      )}
    </div>
  )
}

function Sheet({
  children, onClose, label, tall,
}: {
  children: React.ReactNode
  onClose: () => void
  label: string
  tall?: boolean
}) {
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])
  return (
    <div role="dialog" aria-modal="true" aria-label={label} className="fixed inset-0 z-50 flex items-end justify-center">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-[6px]"
      />
      <div className={`relative flex w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-[#141516] pt-3 shadow-2xl ${tall ? 'h-[88dvh]' : 'max-h-[72dvh]'}`}>
        <div className="mx-auto mb-1 h-1 w-10 shrink-0 rounded-full bg-white/20" />
        {children}
      </div>
    </div>
  )
}

function CardImage({ item, eager, fit = 'cover' }: { item: FeedItem; eager: boolean; fit?: 'cover' | 'smart' }) {
  const [loaded, setLoaded] = useState(false)
  // Charts, rankings, cartoons and infographics must never be cropped:
  // show them whole over a blurred, darkened fill of themselves.
  const contain = fit === 'smart' && item.type !== 'Photo'
  if (contain) {
    return (
      <span className="relative block h-full w-full overflow-hidden bg-[#0b0c0c]">
        <img
          src={item.image}
          alt=""
          aria-hidden
          loading={eager ? 'eager' : 'lazy'}
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl brightness-[0.4]"
          draggable={false}
        />
        <img
          src={item.image}
          alt={item.title}
          loading={eager ? 'eager' : 'lazy'}
          onLoad={() => setLoaded(true)}
          className={`img-fade relative h-full w-full object-contain ${loaded ? 'loaded' : ''}`}
          draggable={false}
        />
      </span>
    )
  }
  return (
    <img
      src={item.image}
      alt={item.title}
      loading={eager ? 'eager' : 'lazy'}
      onLoad={() => setLoaded(true)}
      className={`img-fade h-full w-full object-cover ${loaded ? 'loaded' : ''}`}
      draggable={false}
    />
  )
}

function FeedCard({
  item, position, total, saved, eager, showHint, onToggleSave, onOpenDetail, onShare,
}: {
  item: FeedItem
  position: number
  total: number
  saved: boolean
  eager: boolean
  showHint: boolean
  onToggleSave: () => void
  onOpenDetail: () => void
  onShare: () => void
}) {
  return (
    <article className="feed-item relative h-[100dvh] w-full overflow-hidden bg-black">
      <button
        type="button"
        aria-label={`Open details: ${item.title}`}
        onClick={onOpenDetail}
        className="absolute inset-0 h-full w-full cursor-pointer"
      >
        <CardImage item={item} eager={eager} fit="smart" />
      </button>

      {/* readability gradient */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

      {/* caption block */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-[max(env(safe-area-inset-bottom),1.25rem)]">
        <div className="flex items-center gap-2 pr-14">
          <span
            className="text-[10px] font-bold uppercase tracking-[0.2em]"
            style={{ color: ACCENT }}
          >
            {item.category}
          </span>
          <span className="rounded-full border border-white/25 px-2 py-[3px] text-[9px] font-medium uppercase tracking-[0.14em] text-white/70">
            {item.type}
          </span>
          <span className="ml-auto text-[10px] tabular-nums tracking-[0.14em] text-white/50">
            {String(position + 1).padStart(2, '0')} / {total}
          </span>
        </div>
        <h2 className="font-display mt-2 max-w-[92%] text-[24px] font-medium leading-[1.15]">
          {item.title}
        </h2>
        <p className="mt-1.5 max-w-[92%] text-[13.5px] leading-relaxed text-white/65">
          {item.dek}
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.14em] text-white/45">
          {item.source} · {item.time}
        </p>
      </div>

      {/* side actions */}
      <div className="absolute bottom-[calc(max(env(safe-area-inset-bottom),1.25rem)+6.5rem)] right-2.5 flex flex-col gap-2">
        <button
          type="button"
          aria-label={saved ? 'Remove from saved' : 'Save this visual'}
          aria-pressed={saved}
          onClick={onToggleSave}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/65 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
          style={saved ? { color: ACCENT } : undefined}
        >
          {saved
            ? <BookmarkCheck size={21} strokeWidth={1.9} />
            : <Bookmark size={21} strokeWidth={1.9} />}
        </button>
        <button
          type="button"
          aria-label="Share this visual"
          onClick={onShare}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/65 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
        >
          <Share2 size={20} strokeWidth={1.9} />
        </button>
        <button
          type="button"
          aria-label="Story details"
          onClick={onOpenDetail}
          className="flex h-12 w-12 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md transition-all duration-200 hover:bg-black/65 active:scale-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
        >
          <Info size={21} strokeWidth={1.9} />
        </button>
      </div>

      {/* first-card swipe hint */}
      {showHint && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[46%] flex flex-col items-center gap-1 text-white/80">
          <ChevronUp size={22} className="swipe-hint" />
          <span className="text-[10px] uppercase tracking-[0.24em]">Swipe up</span>
        </div>
      )}
    </article>
  )
}

function DetailSheet({
  item, saved, onToggleSave, onShare, onDelete, onClose,
}: {
  item: FeedItem
  saved: boolean
  onToggleSave: () => void
  onShare: () => void
  onDelete: () => void
  onClose: () => void
}) {
  const [confirmDelete, setConfirmDelete] = useState(false)
  useEffect(() => {
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-50 flex items-end justify-center"
    >
      <button
        type="button"
        aria-label="Close details"
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-[6px]"
      />
      <div className="relative flex max-h-[82dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-[#141516] shadow-2xl">
        <div className="relative h-52 shrink-0">
          <CardImage item={item} eager fit="smart" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141516] via-transparent to-black/30" />
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-3 top-[max(env(safe-area-inset-top),0.75rem)] flex h-10 w-10 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md transition-colors hover:bg-black/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
          >
            <X size={19} />
          </button>
        </div>
        <div className="no-scrollbar overflow-y-auto px-5 pb-[max(env(safe-area-inset-bottom),1.25rem)] pt-1">
          <div className="flex items-center gap-2">
            <span
              className="text-[10px] font-bold uppercase tracking-[0.2em]"
              style={{ color: ACCENT }}
            >
              {item.category}
            </span>
            <span className="rounded-full border border-white/20 px-2 py-[3px] text-[9px] font-medium uppercase tracking-[0.14em] text-white/65">
              {item.type}
            </span>
            {item.date && (
              <span className="ml-auto text-[10px] uppercase tracking-[0.14em] text-white/40">
                {fmtDay(item.date)}
              </span>
            )}
          </div>
          <h2 className="font-display mt-2.5 text-[24px] font-medium leading-[1.18]">
            {item.title}
          </h2>
          <p className="mt-3 text-[14.5px] leading-[1.65] text-white/72">
            {item.dek}
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.14em] text-white/45">
            {item.source} · {item.time}
          </p>
          <div className="mt-5 flex gap-3">
            <a
              href={item.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-[13.5px] font-semibold text-black transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
              style={{ background: ACCENT }}
            >
              Read at {item.source}
              <ArrowUpRight size={16} strokeWidth={2.2} />
            </a>
            <button
              type="button"
              onClick={onShare}
              aria-label="Share this visual"
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
            >
              <Share2 size={20} strokeWidth={1.9} />
            </button>
            <button
              type="button"
              onClick={onToggleSave}
              aria-label={saved ? 'Remove from saved' : 'Save this visual'}
              aria-pressed={saved}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/20 text-white transition-colors hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833]"
              style={saved ? { color: ACCENT, borderColor: ACCENT } : undefined}
            >
              {saved
                ? <BookmarkCheck size={20} strokeWidth={1.9} />
                : <Bookmark size={20} strokeWidth={1.9} />}
            </button>
            <button
              type="button"
              onClick={() => {
                if (confirmDelete) {
                  onDelete()
                } else {
                  setConfirmDelete(true)
                }
              }}
              aria-label={confirmDelete ? 'Tap again to confirm deletion' : 'Delete this visual'}
              className={`flex h-12 shrink-0 items-center justify-center gap-1 rounded-full border px-3 text-[11px] font-semibold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ee9833] ${
                confirmDelete
                  ? 'border-red-500 bg-red-500 text-white'
                  : 'border-white/20 text-white/70 hover:border-white/50'
              }`}
            >
              <Trash2 size={18} strokeWidth={1.9} />
              {confirmDelete && 'Sure?'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
