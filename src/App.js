import Body from "./components/Body";
import Header from "./components/Header";
import { createBrowserRouter, RouterProvider} from "react-router-dom"

import MainContainer from "./components/MainContainer";
import WatchVideo from "./components/WatchVideo";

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
