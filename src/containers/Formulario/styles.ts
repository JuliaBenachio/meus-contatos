import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const Container = styled.section`
  grid-area: main;

  display: flex;
  justify-content: center;
  align-items: center;

  padding: 24px;
`

export const Card = styled.div`
  width: 100%;
  max-width: 428px;

  background-color: ${variaveis.salmaoClaro};
  padding: 24px;
  border-radius: 8px;
  box-shadow: 0 0 8px rgba(0, 0, 0, 0.1);
`

export const Titulo = styled.h2`
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #000;
`

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const Campo = styled.input`
  padding: 12px;
  border-radius: 6px;
  border: none;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #e57373;
  }
`

export const GrupoCampos = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`

export const Botao = styled.button`
  margin-top: 8px;
  padding: 12px;
  background-color: #e57373;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;

  &:hover {
    background-color: #d65c5c;
  }
`
