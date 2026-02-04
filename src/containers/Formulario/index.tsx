import { FormEvent, useState } from 'react'
import {
  Container,
  Card,
  Titulo,
  Form,
  Campo,
  GrupoCampos,
  Botao
} from './styles'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'

import { cadastrar } from '../../store/reducers/contatos'

const Formulario = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [nome, setNome] = useState('')
  const [telefone, setTelefone] = useState('')
  const [email, setEmail] = useState('')

  const cadastrarContato = (e: FormEvent) => {
    e.preventDefault()
    dispatch(
      cadastrar({
        nome,
        telefone,
        email
      })
    )
    navigate('/')
  }

  return (
    <Container>
      <Card>
        <Titulo>Novo Contato</Titulo>

        <Form onSubmit={cadastrarContato}>
          <Campo
            type="text"
            placeholder="Nome completo"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />

          <GrupoCampos>
            <Campo
              type="text"
              placeholder="Telefone"
              value={telefone}
              onChange={(e) => setTelefone(e.target.value)}
            />

            <Campo
              type="text"
              placeholder="E-mail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </GrupoCampos>

          <Botao type="submit">Cadastrar</Botao>
        </Form>
      </Card>
    </Container>
  )
}

export default Formulario
