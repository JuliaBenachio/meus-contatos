import styled from 'styled-components'

export const Container = styled.main`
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
