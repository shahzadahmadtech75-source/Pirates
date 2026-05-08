
import {BrowserRouter as Router , Routes , Route} from 'react-router-dom'
import CreatePost from './pages/CreatePost'
import Feed from './pages/Feed'
import Navbar from './components/Navbar'


function App() {
  
  return (
    <>
   
    <Router>
      <Routes>
        <Route path='/' element = { <Navbar/>}/>
        <Route path='/create-post' element = {<CreatePost/>}/>
        <Route path='/feed' element = {<Feed/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App