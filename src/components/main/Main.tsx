import { Link } from "react-router-dom";
import mainimage1 from "./images/Rectangle Copy.svg"

const Main = () => {
  return (
    <>
      <section>
        <div className="mycon bg-black">
          <Link to={"/"}>
            <img src={mainimage1} alt="" className="mainimage1"/>
          </Link>
          <div className="maintext"> 

          </div>
        </div>
      </section>
    </>
  );
};

export default Main;
