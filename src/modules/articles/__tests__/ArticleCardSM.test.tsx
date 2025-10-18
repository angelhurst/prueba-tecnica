import { render, screen } from '@testing-library/react'
import { Article } from '../types'
import { ArticleCard } from '../components/ArticleCard'

describe('ArticleCard', () => {
  const article: Article = {
    id: '1',
    title: 'Introducción a Testing en React',
    image: 'https://picsum.photos/seed/react/400/300',
    summary: 'Buenas prácticas para comenzar con pruebas unitarias en componentes React.'
  }

  test('ArticleCard rederiza correctamente', () => {
    render(<ArticleCard article={article} />)

    expect(
      screen.getByRole('img', { name: /Introducción a Testing en React/i })
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: /Introducción a Testing en React/i })
    ).toBeInTheDocument()
    expect(
      screen.getByText(
        /Buenas prácticas para comenzar con pruebas unitarias en componentes React./i
      )
    ).toBeInTheDocument()
  })

  test('Muestre error si no existe un artículo', () => {
    render(<ArticleCard article={null as any} />)
    expect(screen.getByText(/No se pudo cargar el archivo/i)).toBeInTheDocument()
  })
})
