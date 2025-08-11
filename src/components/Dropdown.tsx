import { useEffect, useMemo, useRef, useState } from 'react'
import { icon } from '../assets/images'

export interface DropdownOption<T extends string = string> {
  value: T
  label: string
}

interface DropdownProps<T extends string = string> {
  value?: T | ''
  onChange?: (value: T) => void
  options: Array<DropdownOption<T>>
  placeholder?: string
  disabled?: boolean
  className?: string
}

export function Dropdown<T extends string = string>({
  value = '',
  onChange,
  options,
  placeholder = 'Selecione',
  disabled,
  className,
}: DropdownProps<T>) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const selected = useMemo(() => options.find((o) => o.value === value), [options, value])

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!containerRef.current) return
      if (!containerRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  function toggle() {
    if (disabled) return
    setOpen((o) => !o)
  }

  function handleSelect(next: T) {
    onChange?.(next)
    setOpen(false)
  }

  return (
    <div ref={containerRef} className={`relative ${className ?? ''}`}>
      <button
        type="button"
        onClick={toggle}
        disabled={disabled}
        className={`h-12 w-full flex items-center gap-2 py-3.5 px-0.5 disabled:opacity-60`}
      >
        <span className={`flex-1 text-[16px] ${selected ? 'text-grayscale-200' : 'text-grayscale-200'}`}>
          {selected ? selected.label : placeholder}
        </span>
        <img src={icon.arrowDown01} alt="abrir" className="size-6 pointer-events-none" />
      </button>
      <div aria-hidden className="border-b border-[--color-grayscale-100]" />

      {open && !disabled && (
        <div className="absolute z-10 mt-2 w-full rounded-[10px] bg-base-white shadow-[0_8px_24px_0_#0000000f] border border-base-shape p-1">
          {options.map((o) => (
            <button
              key={o.value}
              type="button"
              onClick={() => handleSelect(o.value)}
              className={`w-full text-left text-[14px] px-3 py-2 rounded-[8px] hover:bg-base-background ${
                o.value === value ? 'text-brand-orange-base' : 'text-grayscale-300'
              }`}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}


