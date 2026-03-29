export default function Footer() {

    return(
        <footer className=" p-5 d-flex flex-column justify-content-center  gap-5">
            <div className="container   p-5 ">
            <div className="text">
                <div className="one  d-flex flex-column gap-3 ">
                    <img src="images/Logo (1).png" alt="" /> 
                    <p>We are a residential interior design firm located in Portland. Our boutique-studio offers more than just design services.</p>
                </div>
                <div className="two d-flex flex-column gap-3">
                    <img src="images/Services.png" alt="" />
                    <p>Bonus program <br></br> Gift cards <br></br> Credit and payment <br></br> Service contracts <br></br> Non-cash account  <br></br> Payment  <br></br>   </p>
                </div>
                <div className="three d-flex flex-column gap-3">
                    <img src="images/Assistance to the buyer.png" alt="" />
                  <p>Find an order<br></br> Terms of delivery <br></br> Exchange and return of goods <br></br> Guarantee <br></br> Frequently asked questions  <br></br> Terms of use of the site <br></br>   </p>
               </div>
            </div>
            </div>
            <img src="images/Social Icons.png" className="two" alt="Description" />
            
        </footer>
    )
}