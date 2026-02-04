import BarraLateral from '../../containers/BarraLateral'
import Header from '../../containers/Header'
import ListaDeContatos from '../../containers/ListaDeContatos'

const Home = () => (
  <>
    <Header />
    <BarraLateral mostrarBotoes />
    <ListaDeContatos />
  </>
)

export default Home
