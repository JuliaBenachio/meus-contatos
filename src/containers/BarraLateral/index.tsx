import { useDispatch, useSelector } from 'react-redux'
import { BarraLateralContainer } from './styles'
import { Botao, Pesquisa } from '../../styles'
import { RootReducer } from '../../store'
import { alterarTermo } from '../../store/reducers/filtro'

import { useNavigate } from 'react-router-dom'

type Props = {
  mostrarBotoes: boolean
}

const BarraLateral = ({ mostrarBotoes }: Props) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { termo } = useSelector((state: RootReducer) => state.filtro)

  return (
    <BarraLateralContainer>
      {mostrarBotoes ? (
        <>
          <Pesquisa
            placeholder="Pesquisar contato"
            value={termo}
            onChange={(evento) => dispatch(alterarTermo(evento.target.value))}
          />
          <Botao onClick={() => navigate('/novo')}>Adicionar contato</Botao>
        </>
      ) : (
        <Botao onClick={() => navigate('/')}>Voltar ao inicio</Botao>
      )}
    </BarraLateralContainer>
  )
}
export default BarraLateral
