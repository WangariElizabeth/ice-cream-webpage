//importing the necessary react hooks and utilities

import { createContext,useState,useEffect } from "react";
//create a context object called theme context
//This will allow us to share the theme data globally
export const ThemeContext=createContext()
//This is a theme provider component that wraps part of the app that neeed access to the theme
export default function ThemeProvider({children}){
  const[theme,setTheme]=useState('light')//initialize the theme state default is light
  //useEffect runs everytime theme changes
  //it sets the class on the <body> to match the current theme
  useEffect(()=>{
    // it adds either th dark or light as the body class
    document.body.className=theme;
  },[theme])
  //a function that toggles between the light and dark
  const toggleTheme=()=>{
    setTheme(prev=>(prev==='light'?'dark':'light'))
  }
  //this return statement wrapps all children components and passes down the theme and toggle function
  return(
    <ThemeContext.Provider value={{theme,toggleTheme}}>{children}</ThemeContext.Provider>
  )
}