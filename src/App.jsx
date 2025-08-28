import Name from "./components/name";
import Price from "./components/price";
import Description from "./components/description";
import Image from "./components/image";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

export default function App() {
  const userName = "Zine Eddine";
  //the concept here is simple: the components have arguments (className)
  //I pass props through said argument with each className so that I update the CSS for each component separately
  //The CSS passed is mainly bootstrap classes related, as the guidelines asked
  return (
    <div className="page-background">
      <div className="container">
        <div className="row justify-content-center mb-4">
          <div className="col col-md-5">
            <div className="card text-center shadow-lg">
              <Image className="card-img-top img-fluid w-25 mx-auto mt-3" />
              <div className="card-body">
                <Name className="card-title text-primary" />
                <Description className="card-text text-muted" />
                <Price className="badge bg-success" />
              </div>
            </div>
          </div>
        </div>

        <div className="row justify-content-center">
          <div className="col col-md-5">
            <div className="card text-center shadow-lg p-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <img
                  src="/imgs/user.svg"
                  className="img-fluid"
                  style={{ width: "40px" }}
                  alt="User"
                />
                <p className="mb-0">Hello, {userName}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
