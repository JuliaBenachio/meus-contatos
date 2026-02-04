import styled, { createGlobalStyle } from 'styled-components'
import variaveis from './variaveis'

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Roboto', sans-serif;
    list-style: none;
  }
`
export const Container = styled.div`
  display: grid;

  /* 2 linhas: header / conteúdo */
  grid-template-rows: auto 1fr;

  /* 2 colunas: aside / main */
  grid-template-columns: 240px 1fr;

  /* define as áreas */
  grid-template-areas:
    'header header'
    'aside main';

  min-height: 100vh;
  column-gap: 24px;
  list-style: none;
`
export const Main = styled.main`
  padding: 24px;
`
export const MainContainer = styled.main`
  grid-area: main;
  margin-top: 80px;
  padding: 46px;
  box-sizing: border-box;
  display: grid;
  grid-area: main;
  grid-template-columns: repeat(auto-fill, minmax(240px 1fr));
  gap: 24px;
  align-items: start;
  height: 100vh;
  overflow-y: scroll;
`
export const Titulo = styled.h2`
  display: flex;
  font-size: 18px;
  margin-top: 8px;
  font-weight: bold;
`
export const FormContainer = styled.main`
  padding: 0 40px;
  height: 100vh;
  overflow-y: scroll;
`
export const Pesquisa = styled.input`
  padding: 8px;
  background-color: ${variaveis.salmaoClaro};
  border-radius: 8px;
  font-weight: bold;
  border: none;
  width: 100%;
  outline: none;
  text-align: center;

  &::placeholder {
    color: #000;
    text-align: center;
    font-weight: bold;
  }
`
export const Botao = styled.button`
  padding: 8px;
  background-color: ${variaveis.salmaoClaro};
  border-radius: 8px;
  font-weight: bold;
  border: none;
  width: 100%;
  outline: none;
  text-align: center;
  cursor: pointer;
  text-decoration: none;

  &:hover {
    opacity: 0.9;
  }
`
