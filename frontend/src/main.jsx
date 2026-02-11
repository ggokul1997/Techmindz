import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import { createRoutesFromElements, Route, createBrowserRouter ,RouterProvider} from 'react-router-dom';
import Products from './screens/Products.jsx';
import Orders from './screens/Orders.jsx';
import store from './store.js';
import { Provider } from 'react-redux';

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
    <Route index element={<Products/>} />
    <Route path="/orders" element={<Orders />} />
    </Route>
  ) 
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
