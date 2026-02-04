import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import * as C from './styles'
import { remover, editar } from '../../store/reducers/contatos'
import Contato from '../../models/Contato'

type Props = Contato

const Contatos = ({
  nome,
  telefone: telefoneOriginal,
  email: emailOriginal,
  id
}: Props) => {
  const dispatch = useDispatch()
  const [estaEditando, setEstaEditando] = useState(false)
  const [telefone, setTelefone] = useState('')
  const [email, setEmail] = useState('')

  useEffect(() => {
    if (telefoneOriginal.length > 0) {
      setTelefone(telefoneOriginal)
    }
  }, [telefoneOriginal])

  useEffect(() => {
    if (emailOriginal.length > 0) {
      setEmail(emailOriginal)
    }
  }, [emailOriginal])

  function cancelarEdicao() {
    setEstaEditando(false)
    setTelefone(telefoneOriginal)
    setEmail(emailOriginal)
  }

  return (
    <C.CardContainer>
      <C.CardContato>
        <C.ConteudoCard>
          <C.ContatoNome>{nome}</C.ContatoNome>
          <C.ContatoTelefone
            disabled={!estaEditando}
            value={telefone}
            onChange={(evento) => setTelefone(evento.target.value)}
          />
          <C.ContatoEmail
            disabled={!estaEditando}
            value={email}
            onChange={(evento) => setEmail(evento.target.value)}
          />
        </C.ConteudoCard>
        <C.BarraAcoes>
          {estaEditando ? (
            <>
              <C.Botoes
                onClick={() => {
                  dispatch(editar({ nome, telefone, email, id }))
                  setEstaEditando(false)
                }}
              >
                Salvar
              </C.Botoes>
              <C.Botoes
                onClick={() => {
                  cancelarEdicao
                }}
              >
                Cancelar
              </C.Botoes>
            </>
          ) : (
            <>
              <C.Botoes onClick={() => setEstaEditando(true)}>Editar</C.Botoes>
              <C.Botoes onClick={() => dispatch(remover(id))}>Deletar</C.Botoes>
            </>
          )}
        </C.BarraAcoes>
      </C.CardContato>
    </C.CardContainer>
  )
}

export default Contatos
