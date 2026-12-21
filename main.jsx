import React from 'react'
import {createRoot,hydrateRoot} from 'react-dom/client'
import App from './App.jsx'
import '@fontsource-variable/manrope'
import './style.css'

const root = document.getElementById('root')
if(root.hasChildNodes()){
  hydrateRoot(root,<App path={location.pathname}/>)
}else{
  createRoot(root).render(<App path={location.pathname}/>)
}
