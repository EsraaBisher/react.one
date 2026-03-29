export default function Header(){
    return(
      
        <header>
            <div className="container p-4 ">
            <div className="row">
                <div className="col-12 col-6 col-3 d-flex justify-content-between align-items-center">
                   <img src=" images/logo.png" alt="Logo" />
                   <img src=" images/search field.png" alt="Search" />
                   <nav className="d-flex gap-5">
                    <a href="">Home</a>
                    <a href="">About</a>
                    <a href="">Contact Us</a>
                    <a href="">Blog</a>
                   </nav>
                   <img src="images/Icons.svg" alt="icons" />
                   
                </div>
            </div>
            </div>
        </header>



    )
    
}