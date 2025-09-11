import '../styles/header.css'
import { Link } from 'react-router-dom'
import { useContext } from 'react'
import { ThemeContext } from '../context/themecontext'
import * as Switch from '@radix-ui/react-switch'
export default function Header(){
  const {toggleTheme,theme}=useContext(ThemeContext)
  return(
    // <header className='header'>
    //   <nav className='navbar'>
    //     <h1 className='logo'>Scoop & Smile</h1>
    //     <ul className='nav-links'>
    //       <li><a href='#home'>Home</a></li>
    //       <li><a href='#about'>About</a></li>
    //       <li><a href='#services'>Services</a></li>
    //       <li><a href='#contact'>Contact</a></li>

    //     </ul>

    //   </nav>

    // </header>


    <header className='header'>
      <nav className='navbar'>
        <h1 className='logo'>Scoop & Smile</h1>
        <ul className='nav-links'>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/services">Services</Link></li>
          <li><Link to="/contact">Contact</Link></li>
           <li><Link to="/users">Users</Link></li>
         
        </ul>
        {/* <button className='theme-toggle'onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Dark' : '☀️ Light'}

        </button> */}
        <div className='theme-switch'>
          <label className='switch-label' htmlFor='theme-toggle'>{theme === 'light' ? '☀️' : '🌙'}</label>
          <Switch.Root className='switch-root' id='theme-toggle'checked={theme==='dark'}onCheckedChange={toggleTheme}>
            <Switch.Thumb className='switch-thumb'></Switch.Thumb>

          </Switch.Root>

        </div>

      </nav>

    </header>
  )
}