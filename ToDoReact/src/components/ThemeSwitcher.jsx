function ThemeSwitcher( {switchTheme}){







    return(

<div className="theme-buttons">

  
    <button onClick={() => switchTheme("light")}><i className="fas fa-sun"></i></button>
    <button onClick={() => switchTheme("default")}><i className="fa-solid fa-face-smile"></i> </button>
    <button onClick={() => switchTheme("dark")}><i className="fas fa-moon"> </i></button>

</div>



    )
}
export default ThemeSwitcher