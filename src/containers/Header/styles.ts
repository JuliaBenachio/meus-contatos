import styled from 'styled-components'

export const HeaderContainer = styled.header`
  grid-area: header;

  background-color: #e57373;
  height: 72px;
  width: 100%;
  top: 0;
  z-index: 10;
  position: fixed;

  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 8px;
`
export const Titulo = styled.h1`
  color: #fff;
  font-size: 24px;
  font-weight: bold;
  display: flex;
  align-items: center;
  margin: 0;
  padding: 24px;
`
