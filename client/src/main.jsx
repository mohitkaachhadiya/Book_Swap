import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ToastContainer } from 'react-toastify';
import { BrowserRouter } from 'react-router-dom'
import { Appcontexprovider } from '../contex/Appcontex.jsx';


createRoot(document.getElementById('root')).render(
  <>
    <BrowserRouter>
      <ToastContainer />
      <Appcontexprovider>
        <App />
      </Appcontexprovider>
    </BrowserRouter>
  </>

)
