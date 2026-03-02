import './Styles/App.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';

/*import component */
import Main from './Components/Main';
import Quiz from './Components/Quiz';
import Result from './Components/Result';
import { CheckUserExist } from './helper/helper';
// react router
const router = createBrowserRouter([
  {
    path: '/',
    element: <Main></Main>
  },
  {
    path: '/quiz',
    element: <CheckUserExist><Quiz /></CheckUserExist>
  },
  {
    path: '/result',
    element: <CheckUserExist><Result /></CheckUserExist>
  }
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
