import { render, screen, fireEvent } from '@testing-library/react'
import { SearchBar } from '../components/SearchBar'

describe('SearchBar', () => {
  test('renderiza correctamente el input vacío', () => {
    render(<SearchBar value="" onChange={() => {}} />)

    const input = screen.getByRole('textbox', { name: /buscar/i })
    expect(input).toBeInTheDocument()
    expect(input).toHaveValue('')
  })

  test('muestra el valor inicial del input', () => {
    render(<SearchBar value="React" onChange={() => {}} />)
    const input = screen.getByRole('textbox', { name: /buscar/i })
    expect(input).toHaveValue('React')
  })

  test('llama onChange al escribir en el input', () => {
    const onChange = jest.fn()
    render(<SearchBar value="" onChange={onChange} />)

    const input = screen.getByRole('textbox', { name: /buscar/i })
    fireEvent.change(input, { target: { value: 'Testing' } })
    expect(onChange).toHaveBeenCalledWith('Testing')
  })

  test('muestra el botón "Limpiar" si hay texto', () => {
    render(<SearchBar value="React" onChange={() => {}} />)
    const clearBtn = screen.getByRole('button', { name: /clear/i })
    expect(clearBtn).toBeInTheDocument()
  })

  test('no muestra el botón "Limpiar" si el input está vacío', () => {
    render(<SearchBar value="" onChange={() => {}} />)
    expect(screen.queryByRole('button', { name: /clear/i })).not.toBeInTheDocument()
  })

  test('llama onChange con "" al hacer click en "Limpiar"', () => {
    const onChange = jest.fn()
    render(<SearchBar value="React" onChange={onChange} />)

    const clearBtn = screen.getByRole('button', { name: /clear/i })
    fireEvent.click(clearBtn)
    expect(onChange).toHaveBeenCalledWith('')
  })
})
