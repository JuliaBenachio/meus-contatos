import styled from 'styled-components'
import variaveis from '../../styles/variaveis'

export const CardContainer = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(340px, 1fr));
  gap: 24px;
  justify-content: center;
  justify-items: center;
  align-items: start;
`

export const CardContato = styled.div`
  min-height: 246px;
  width: 440px;
  padding: 20px;

  background-color: #e9a4a4;
  border-radius: 6px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.15);

  display: flex;
  flex-direction: column;
  justify-content: space-between;
`

export const ConteudoCard = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const ContatoNome = styled.h2`
  margin-bottom: 8px;
  font-size: 16px;
`

export const ContatoTelefone = styled.textarea`
  font-size: 14px;
  margin-bottom: 8px;

  resize: none;
  height: 28px;
  width: 100%;
  padding: 4px 6px;
  border: none;
  border-radius: 4px;
  background-color: transparent;
`

export const ContatoEmail = styled.textarea`
  font-size: 14px;
  margin-bottom: 8px;

  resize: none;
  height: 28px;
  width: 100%;
  padding: 4px 6px;
  border: none;
  border-radius: 4px;
  background-color: transparent;
`

export const BarraAcoes = styled.div`
  display: flex;
  justify-content: center;
  gap: 12px;
`

export const Botoes = styled.button`
  min-width: 96px;
  height: 32px;
  font-weight: bold;
  font-size: 14px;
  color: #fff;
  padding: 0 12px;
  border: none;
  cursor: pointer;
  background-color: ${variaveis.salmaoEscuro};
  margin-right: 8px;
`
