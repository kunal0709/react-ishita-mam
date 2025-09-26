import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { Provider } from 'react-redux'
import store from './react-redux/store'
// import Usefer from './Usefer'
// import ContextProvider from './Context/contextProvider'


// import Prea from './Prea.jsx'
//  <App />
// import Im from './components/Im.jsx'




createRoot(document.getElementById('root')).render(
     
   // <ContextProvider>

    <BrowserRouter>
    <Provider store={store} >
      <App/>
    </Provider>
    
    </BrowserRouter>
  
   // </ContextProvider>
 

      // <Usefer/>

    // <Prea/>
    // // <Im/>
       
)
