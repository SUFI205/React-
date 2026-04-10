import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {jsx as _jsx} from "react/js"
import App from './App.jsx'


function myApp()
{
  return (
    <div>
      <h1>custom app !</h1>
    </div>
  )
}

/*const reactelement={
    type: 'a',
    props: {
        href: 'https://www.google.com',
        target: '_blank'
    },
    children: 'click me to visit google'
}*/

const anotherelement = (
    <a href="https://google.com" target='_blank'>visit google</a>
)


const anotheruser="chai aur react"

const reactelement=React.createElement(
    'a',
    {
        href: 'https://www.google.com',
        target: '_blank'
    },
    'click me to visit google'
  

)

createRoot(document.getElementById('root')).render(
    reactelement
)
