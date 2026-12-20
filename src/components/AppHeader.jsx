import { CircleHelp, Droplets, LifeBuoy } from 'lucide-react'

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="АкваСнаб — на главную">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
            <Droplets size={20} strokeWidth={2.2} />
          </span>
          <span className="text-[17px] font-semibold tracking-tight text-slate-900">
            АкваСнаб
          </span>
          <span className="hidden rounded-full bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-500 sm:inline">
            кабинет покупателя
          </span>
        </a>

        <nav className="hidden items-center gap-1 text-sm text-slate-600 md:flex" aria-label="Основная навигация">
          <a href="#" className="rounded-lg px-3 py-2 font-medium text-slate-900 hover:bg-slate-100">
            Заявки
          </a>
          <a href="#invoice" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Счета
          </a>
          <a href="#requisites" className="rounded-lg px-3 py-2 hover:bg-slate-100">
            Реквизиты
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="mailto:manager@example.com"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-100 sm:flex"
          >
            <LifeBuoy size={16} />
            Поддержка
          </a>
          <button
            type="button"
            className="flex items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3 text-sm hover:bg-slate-50"
            aria-label="Профиль покупателя"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-[11px] font-semibold text-white">
              УП
            </span>
            <span className="hidden max-w-[150px] truncate text-slate-700 sm:inline">
              Учебный покупатель
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
