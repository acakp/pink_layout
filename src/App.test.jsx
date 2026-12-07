import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import App from './App.jsx'

function renderApp() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
}

describe('App', () => {
  it('renders the home page with a heading and three feature cards', () => {
    renderApp()

    expect(
      screen.getByRole('heading', {
        name: /Вдохновение\s*в каждой детали/,
      }),
    ).toBeInTheDocument()
    expect(screen.getByText('Идея')).toBeInTheDocument()
    expect(screen.getByText('Подход')).toBeInTheDocument()
    expect(screen.getByText('Результат')).toBeInTheDocument()
  })

  it('makes the Collections link active and hides home content', async () => {
    const user = userEvent.setup()
    renderApp()

    const link = screen.getByRole('link', { name: 'Коллекции' })
    await user.click(link)

    expect(link).toHaveAttribute('aria-current', 'page')
    expect(
      screen.queryByRole('heading', {
        name: /Вдохновение\s*в каждой детали/,
      }),
    ).not.toBeInTheDocument()
  })
})
