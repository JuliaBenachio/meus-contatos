import { useSelector } from 'react-redux'
import Contatos from '../../components/Contatos'
import { MainContainer } from '../../styles'
import { RootReducer } from '../../store'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootReducer) => state.contatos)
  const { termo } = useSelector((state: RootReducer) => state.filtro)
  const filtraContatos = () => {
    return (
      itens.filter(
        (item) => item.nome.toLowerCase().search(termo.toLowerCase()) >= 0
      ),
      itens.filter((item) => item.telefone.search(termo)),
      itens.filter((item) => item.email.search(termo) >= 0)
    )
  }

  return (
    <MainContainer>
      {filtraContatos().map((c) => (
        <>
          <Contatos
            nome={c.nome}
            telefone={c.telefone}
            email={c.email}
            id={c.id}
          />
        </>
      ))}
    </MainContainer>
  )
}

export default ListaDeContatos
