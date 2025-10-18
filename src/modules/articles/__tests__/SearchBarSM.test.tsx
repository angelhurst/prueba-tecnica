import { render, screen, fireEvent } from '@testing-library/react'
import { SearchBar } from '../components/SearchBar'

describe('SearchBar', () => {
  test('Renderiza input vacío', () => {
    render(<SearchBar value="" onChange={() => {}} />)

    const input = screen.getByRole('textbox', { name: /buscar/i })
    expect(input).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  test('Muestra el valor inicial del input', () => {
    render(<SearchBar value="React" onChange={() => {}} />)
    const input = screen.getByRole('textbox', { name: /buscar/i })
    expect(input).toHaveValue('React')
  })

  test('Llama a onChange al escribir en el input', () => {
    const onChange = jest.fn()
    render(<SearchBar value="" onChange={onChange} />)

    const input = screen.getByRole('textbox', { name: /buscar/i })
    fireEvent.change(input, { target: { value: 'Testing' } })
    expect(onChange).toHaveBeenCalledWith('Testing')
  })

  test('Muestra el botón "Limpiar" si hay texto', () => {
    render(<SearchBar value="React" onChange={() => {}} />)
    const clearBtn = screen.getByRole('button', { name: /clear/i })
    expect(clearBtn).toBeInTheDocument()
  })

  test('No muestra el botón "Limpiar" si no hay texto', () => {
    render(<SearchBar value="" onChange={() => {}} />)
    expect(screen.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument()
  })

  test('Llamada a onChange con "" al hacer click en "Limpiar"', () => {
    const onChange = jest.fn()
    render(<SearchBar value="React" onChange={onChange} />)

    const clearBtn = screen.getByRole('button', { name: /clear/i })
    fireEvent.click(clearBtn)
    expect(onChange).toHaveBeenCalledWith('')
  })
})
