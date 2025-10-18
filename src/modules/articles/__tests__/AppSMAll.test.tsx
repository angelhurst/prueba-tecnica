import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { App } from '../../app/App'
import type { Article } from '../types'

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Introducción a Testing en React',
    image: 'https://picsum.photos/seed/react/400/300',
    summary: 'Buenas prácticas para comenzar con pruebas unitarias en componentes React.'
  },
  {
    id: '2',
    title: 'Patrones de Componentes',
    image: 'https://picsum.photos/seed/patterns/400/300',
    summary: 'Cómo estructurar componentes reutilizables y testeables.'
  },
  {
    id: '3',
    title: 'Cypress E2E Básico',
    image: 'https://picsum.photos/seed/cypress/400/300',
    summary: 'Primeros pasos para validar flujos completos de usuario con Cypress.'
  },
  {
    id: '4',
    title: 'RTL vs Enzyme',
    image: 'https://picsum.photos/seed/rtl/400/300',
    summary: 'Diferencias y cuándo usar cada librería de pruebas.'
  },
  {
    id: '5',
    title: 'Mocking de Fetch',
    image: 'https://picsum.photos/seed/fetch/400/300',
    summary: 'Estrategias para simular llamadas a APIs en tus tests.'
  },
  {
    id: '6',
    title: 'Vite y Jest',
    image: 'https://picsum.photos/seed/vite/400/300',
    summary: 'Configurando un entorno rápido de desarrollo y pruebas.'
  }
]

beforeAll(() => {
  global.fetch = jest.fn(() =>
    Promise.resolve({
      json: () => Promise.resolve(mockArticles)
    })
  ) as jest.Mock
})

describe('App', () => {
  test('Renderiza el header, SearchBar y la carga artículos', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Dev Tester Assessment')
    const input = screen.getByRole('textbox', { name: /buscar/i })
    expect(input).toBeInTheDocument()

    await waitFor(() => {
      mockArticles.slice(0, 5).forEach((a) => {
        expect(screen.getByText(a.title)).toBeInTheDocument()
      })
    })

    expect(screen.getByTestId('page-indicator')).toHaveTextContent('Página 1 de 2')
  })

  test('Filtro de  artículos usando SearchBar', async () => {
    render(<App />)
    const input = screen.getByRole('textbox', { name: /buscar/i })

    await waitFor(() => screen.getByText(/Introducción a Testing en React/i))

    fireEvent.change(input, { target: { value: 'Vite' } })
    await waitFor(() => {
      expect(screen.getByText(/Vite y Jest/i)).toBeInTheDocument()
      expect(screen.queryByText(/Introducción a Testing en React/i)).not.toBeInTheDocument()
    })
  })

  test('Navegar entre páginas', async () => {
    render(<App />)

    await waitFor(() => screen.getByText(/Introducción a Testing en React/i))

    const nextBtn = screen.getByLabelText('next')
    const prevBtn = screen.getByLabelText('prev')

    expect(screen.getByTestId('page-indicator')).toHaveTextContent('Página 1 de 2')

    fireEvent.click(nextBtn)
    await waitFor(() => {
      expect(screen.getByText(/E2E/i)).toBeInTheDocument()
      expect(screen.getByTestId('page-indicator')).toHaveTextContent('Página 2 de 2')
    })

    expect(prevBtn).not.toBeDisabled()
    expect(nextBtn).toBeDisabled()
  })
})
