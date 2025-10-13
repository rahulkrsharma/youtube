import Body from "./components/Body";
import Header from "./components/Header";
import { createBrowserRouter, RouterProvider} from "react-router-dom"

import MainContainer from "./components/MainContainer";
import WatchVideo from "./components/WatchVideo";
import HooksDemo from "./components/HooksDemo";
import RefDemo from "./components/RefDemo";

function App() {

  const appRouter = createBrowserRouter([
    {
      path:"/",
      element:<Body/>,
      children:[
        {
          path:"/",
          element:<MainContainer/>
        },
        {
          path:"watch",
          element:<WatchVideo/>
        },
        {
          path:"hooksDemo",
          element:<><HooksDemo/> <RefDemo/></>
        }
      ]
    }
])
  return (
    <div className="">
      <Header/>
      <RouterProvider router={appRouter}/>
    </div>

  );
}

export default App;
