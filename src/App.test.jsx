import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import App from './App'

describe('SJL landing page', () => {
  beforeEach(() => {
    localStorage.clear()
    window.history.replaceState(null, '', '/')
  })
  it('renders two identical groups for a seamless expertise ticker', () => {
    const { container } = render(<App />)
    const groups = container.querySelectorAll('.marquee-group')

    expect(groups).toHaveLength(2)
    expect(groups[0].textContent).toBe(groups[1].textContent)
    expect(groups[1]).toHaveAttribute('aria-hidden', 'true')
  })

  it('keeps the About Us heading free of inline decorative media', () => {
    render(<App />)
    const heading = screen.getByRole('heading', {
      level: 2,
      name: /independent expertise for institutions shaping global progress/i,
    })

    expect(heading.querySelector('img')).not.toBeInTheDocument()
  })

  it('uses unique commissioned images for every non-Hero inline placement', () => {
    const { container } = render(<App />)
    const sources = [...container.querySelectorAll('main img')]
      .map((image) => image.getAttribute('src'))

    expect(sources).toEqual([
      '/assets/experience-advisory.jpg',
      '/assets/why-sjl-independent-judgment.jpg',
      '/assets/sectors-development-campus.jpg',
      '/assets/trust-listening.jpg',
    ])
  })

  it('renders the complete English narrative and institutional structure', () => {
    render(<App />)

    expect(screen.getByRole('heading', {
      level: 1,
      name: /financial transparency that strengthens global institutions/i,
    })).toBeInTheDocument()

    expect(screen.getByText(/navigating accounting standards with global expertise/i)).toBeInTheDocument()

    for (const label of ['About Us', 'Services', 'Experience', 'Impact', 'Why SJL', 'Sectors', 'Trust']) {
      expect(screen.getByRole('region', { name: label })).toBeInTheDocument()
    }

    expect(screen.getByRole('heading', { level: 3, name: 'Mission' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'Vision' })).toBeInTheDocument()
    expect(screen.getAllByTestId('service')).toHaveLength(6)
    expect(screen.getAllByTestId('differentiator')).toHaveLength(6)
    expect(screen.getAllByTestId('sector')).toHaveLength(6)
    expect(screen.getByText('+20')).toBeInTheDocument()
  })

  it('opens the local meeting dialog and confirms without transmitting data', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: /schedule a meeting/i }))
    const dialog = screen.getByRole('dialog', { name: /strategic meeting/i })
    await user.type(within(dialog).getByLabelText(/^name$/i), 'Maria')
    await user.type(within(dialog).getByLabelText(/business email/i), 'maria@example.com')
    await user.click(within(dialog).getByRole('button', { name: /prepare request/i }))

    expect(within(dialog).getByText(/request prepared/i)).toBeInTheDocument()
    expect(within(dialog).getByText(/no data was transmitted/i)).toBeInTheDocument()
  })

  it('toggles the mobile navigation with accessible state', async () => {
    const user = userEvent.setup()
    render(<App />)
    const menuButton = screen.getByRole('button', { name: /open menu/i })

    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument()
  })

  it('offers a skip link to the main landmark', () => {
    render(<App />)
    expect(screen.getByRole('link', { name: /skip to main content/i })).toHaveAttribute('href', '#main-content')
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content')
  })

  it('keeps collapsed accordion content out of the accessibility tree', async () => {
    const user = userEvent.setup()
    render(<App />)
    const service = screen.getAllByTestId('service')[1]
    const button = within(service).getByRole('button')
    const panel = service.querySelector('.service-description')
    expect(button).toHaveAttribute('aria-controls', panel.id)
    expect(panel).toHaveAttribute('hidden')
    await user.click(button)
    expect(button).toHaveAttribute('aria-expanded', 'true')
    expect(panel).not.toHaveAttribute('hidden')
  })

  it('traps dialog focus and returns it to the opener', async () => {
    const user = userEvent.setup()
    render(<App />)
    const opener = screen.getByRole('button', { name: /schedule a meeting/i })
    await user.click(opener)
    const dialog = screen.getByRole('dialog')
    expect(dialog).toContainElement(document.activeElement)
    expect(screen.getByRole('link', { name: /skip to main content/i, hidden: true }).inert).toBe(true)
    await user.tab({ shift: true })
    expect(dialog).toContainElement(document.activeElement)
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(opener).toHaveFocus()
    expect(screen.getByRole('link', { name: /skip to main content/i }).inert).toBe(false)
  })

  it('can pause and resume the moving expertise strip', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /pause moving text/i }))
    expect(screen.getByRole('button', { name: /resume moving text/i })).toBeInTheDocument()
    expect(document.querySelector('.marquee')).toHaveClass('is-paused')
  })

  it('opens an accessibility menu and closes it with Escape', async () => {
    const user = userEvent.setup()
    render(<App />)
    const trigger = screen.getByRole('button', { name: /accessibility options/i })
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await user.click(trigger)
    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('region', { name: /accessibility settings/i })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('region', { name: /accessibility settings/i })).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('changes text size and saves the selected accessibility settings', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /accessibility options/i }))
    await user.click(screen.getByRole('button', { name: /increase text size/i }))
    expect(screen.getByText('125%')).toBeInTheDocument()
    expect(document.documentElement).toHaveAttribute('data-a11y-text', '125')
    await user.click(screen.getByRole('checkbox', { name: /high contrast/i }))
    await user.click(screen.getByRole('checkbox', { name: /extra text spacing/i }))
    await user.click(screen.getByRole('checkbox', { name: /reduce motion/i }))
    expect(document.documentElement).toHaveAttribute('data-a11y-contrast', 'high')
    expect(document.documentElement).toHaveAttribute('data-a11y-spacing', 'on')
    expect(document.documentElement).toHaveAttribute('data-a11y-motion', 'off')
    expect(JSON.parse(localStorage.getItem('sjl-accessibility-settings'))).toEqual({ textSize: 125, highContrast: true, extraSpacing: true, reducedMotion: true })
  })

  it('resets accessibility settings to their defaults', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /accessibility options/i }))
    await user.click(screen.getByRole('button', { name: /increase text size/i }))
    await user.click(screen.getByRole('checkbox', { name: /high contrast/i }))
    await user.click(screen.getByRole('button', { name: /reset accessibility settings/i }))
    expect(screen.getByText('100%')).toBeInTheDocument()
    expect(screen.getByRole('checkbox', { name: /high contrast/i })).not.toBeChecked()
    expect(document.documentElement).toHaveAttribute('data-a11y-text', '100')
  })

  it('provides five distinct navigable views and a statement', () => {
    for (const view of ['about', 'services', 'experience', 'sectors', 'accessibility']) {
      window.history.replaceState(null, '', `/?view=${view}`)
      const { unmount } = render(<App />)
      expect(screen.getByRole('main')).toBeInTheDocument()
      expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
      unmount()
    }
  })

  it('provides an audio resource with a readable transcript', () => {
    const { container } = render(<App />)
    expect(container.querySelector('audio source')).toHaveAttribute('src', '/assets/accessibility-summary.m4a')
    expect(screen.getByText(/all navigation and the consultation form can be used with a keyboard/i)).toBeInTheDocument()
  })
})
