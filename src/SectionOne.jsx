export default function SectionOne(){

    return(
        <section>
            <div className="container p-3 ">
            <div className="p-4 d-flex gap-5">
                <img className="img" src="images/iphone 14 pro 1.png" alt="iphone" />
                <div className="text">
                    <h1 className="H">Apple iPhone 14 Pro Max</h1>
                    <br></br>
                    <h2> 
                    <span className="after">$1399</span>
                    <span className="before">$1499</span>
                    </h2>
                    <br></br>
                    <p>Enhanced capabilities thanks toan enlarged display of 6.7 inchesand work without rechargingthroughout the day. Incredible photosas in weak, yesand in bright lightusing the new systemwith two cameras</p>
                    <br></br>
                    <div className="buttonn d-flex gap-3">
                    <button className="btn btn-white text-dark">Add To Wishlist</button>
                    <button className="btn btn-dark text-white">Add To Cart</button>
                    </div>
                    <br></br>
                    <br></br>
                    <img src="images/icons.png" alt="icons" />

                </div>
            </div>
            </div>
        </section>
    )

}