import { render, screen, fireEvent } from '@testing-library/react'
import { ArticleList } from '../components/ArticleList'
import { Article } from '../types'

describe('ArticleList', () => {
  const articles: Article[] = [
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

  test('Renderiza primera página de artículos', () => {
    render(<ArticleList items={articles} pageSize={3} />)

    expect(screen.getAllByRole('article')).toHaveLength(3)
    expect(screen.getByText(/Introducción a Testing en React/i)).toBeInTheDocument()
    expect(screen.getByText(/Patrones de Componentes/i)).toBeInTheDocument()
    expect(screen.getByText(/Cypress E2E Básico/i)).toBeInTheDocument()

    expect(screen.getByTestId('page-indicator')).toHaveTextContent('Página 1 de 2')
  })

  test('Navegar entre páginas', () => {
    render(<ArticleList items={articles} pageSize={3} />)

    const nextBtn = screen.getByLabelText('next')
    const prevBtn = screen.getByLabelText('prev')

    fireEvent.click(nextBtn)
    expect(screen.getByText(/RTL vs Enzyme/i)).toBeInTheDocument()
    expect(screen.getByText(/e2e/i)).toBeInTheDocument()
    expect(screen.getByText(/Mocking de Fetch/i)).toBeInTheDocument()
    expect(screen.getByTestId('page-indicator')).toHaveTextContent('Página 2 de 2')

    expect(prevBtn).not.toBeDisabled()
    expect(nextBtn).toBeDisabled()
  })

  test('Muestra mensaje de error si no hay artículos', () => {
    render(<ArticleList items={[]} />)
    expect(screen.getByRole('status')).toHaveTextContent('No hay artículos')
  })
})
