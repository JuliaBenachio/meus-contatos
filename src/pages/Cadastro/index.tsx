import BarraLateral from '../../containers/BarraLateral'
import Formulario from '../../containers/Formulario'
import Header from '../../containers/Header'

const Cadastro = () => (
  <>
    <Header />
    <BarraLateral mostrarBotoes={false} />
    <Formulario />
  </>
)

export default Cadastro
