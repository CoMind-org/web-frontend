import { Children, isValidElement, useEffect, useId, useRef, useState } from 'react'
import type { ReactNode, KeyboardEvent } from 'react'
import { Check, ChevronDown } from 'lucide-react'

type Props = {
  children: ReactNode
  value?: string | number
  defaultValue?: string | number
  name?: string
  disabled?: boolean
  'aria-label'?: string
  onChange?: (event: { target: { value: string } }) => void
}

export default function Dropdown(props: Props) {
  const options = Children.toArray(props.children).filter(isValidElement<{ value: string | number; children: ReactNode; disabled?: boolean }>).map(child => ({ value: String(child.props.value), label: child.props.children, disabled: child.props.disabled }))
  const [local, setLocal] = useState(String(props.defaultValue ?? options[0]?.value ?? ''))
  const value = String(props.value ?? local)
  const selected = options.findIndex(option => option.value === value)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const trigger = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const search = useRef({ text: '', time: 0 })
  const id = useId()
  useEffect(() => {
    if (!open) return
    const dismiss = (event: Event) => {
      if (event.target instanceof Node && menu.current?.contains(event.target)) return
      menu.current?.hidePopover()
    }
    window.addEventListener('resize', dismiss)
    window.addEventListener('scroll', dismiss, true)
    return () => {
      window.removeEventListener('resize', dismiss)
      window.removeEventListener('scroll', dismiss, true)
    }
  }, [open])
  function close() { menu.current?.hidePopover() }
  function reveal(index = Math.max(0, selected)) {
    const button = trigger.current, panel = menu.current
    if (!button || !panel || props.disabled) return
    const rect = button.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom - 12
    const above = rect.top - 12
    const height = Math.min(260, Math.max(below, above))
    panel.style.width = `${Math.min(Math.max(rect.width, 160), window.innerWidth - 24)}px`
    panel.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - Math.max(rect.width, 160) - 12))}px`
    panel.style.maxHeight = `${height}px`
    panel.style.top = below >= Math.min(260, options.length * 36 + 10) || below >= above ? `${rect.bottom + 6}px` : 'auto'
    panel.style.bottom = panel.style.top === 'auto' ? `${window.innerHeight - rect.top + 6}px` : 'auto'
    setActive(index)
    panel.showPopover()
    requestAnimationFrame(() => document.getElementById(`${id}-${index}`)?.scrollIntoView({ block: 'nearest' }))
  }
  function choose(index: number) {
    const option = options[index]
    if (!option || option.disabled) return
    setLocal(option.value)
    props.onChange?.({ target: { value: option.value } })
    close()
    trigger.current?.focus()
  }
  function keyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
      event.preventDefault()
      const enabled = options.map((option, i) => option.disabled ? -1 : i).filter(i => i >= 0)
      const current = enabled.indexOf(active)
      const next = event.key === 'Home' ? enabled[0] : event.key === 'End' ? enabled.at(-1) : enabled[(current + (event.key === 'ArrowDown' ? 1 : -1) + enabled.length) % enabled.length]
      if (next !== undefined) { if (!open) reveal(Math.max(0, selected)); else { setActive(next); document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' }) } }
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open) choose(active); else reveal()
    } else if (event.key === 'Escape' || event.key === 'Tab') close()
    else if (event.key.length === 1) {
      search.current = { text: (Date.now() - search.current.time < 600 ? search.current.text : '') + event.key.toLowerCase(), time: Date.now() }
      const next = options.findIndex(option => !option.disabled && String(option.label).toLowerCase().startsWith(search.current.text))
      if (next >= 0) { if (open) { setActive(next); document.getElementById(`${id}-${next}`)?.scrollIntoView({ block: 'nearest' }) } else choose(next) }
    }
  }
  return <span className="comind-dropdown">
    {props.name && <input type="hidden" name={props.name} value={value} disabled={props.disabled} />}
    <button type="button" ref={trigger} className="dropdown-trigger" role="combobox" aria-label={props['aria-label']} aria-haspopup="listbox" aria-expanded={open} aria-controls={id} aria-activedescendant={open ? `${id}-${active}` : undefined} disabled={props.disabled} onKeyDown={keyDown} onClick={() => open ? close() : reveal()}><span>{options[selected]?.label || 'Select an option'}</span><ChevronDown size={14} /></button>
    <div id={id} ref={menu} popover="auto" role="listbox" aria-label={props['aria-label'] || 'Options'} className="dropdown-menu" onToggle={event => setOpen(event.newState === 'open')}>
      {options.map((option, index) => <div key={option.value} id={`${id}-${index}`} role="option" aria-selected={option.value === value} aria-disabled={option.disabled} className={`dropdown-option ${active === index ? 'highlighted' : ''}`} onPointerMove={() => !option.disabled && setActive(index)} onMouseDown={event => event.preventDefault()} onClick={event => { event.preventDefault(); event.stopPropagation(); choose(index) }}><span>{option.label}</span>{option.value === value && <Check size={14} />}</div>)}
    </div>
  </span>
}
