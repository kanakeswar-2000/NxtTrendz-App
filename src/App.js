import {Routes,Route,BrowserRouter} from "react-router-dom"
import './App.css';
import Home from "./components/Home"
import LoginForm from "./components/Login"
function App() {
  return (
    <div className="App">
        <BrowserRouter>
          <Routes>
            <Route exact path="/" element={<Home/>}/>
            <Route path="/login" element={<LoginForm />}/>
          </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
