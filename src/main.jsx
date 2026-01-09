import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router-dom";
import './index.css';
import 'antd/dist/reset.css';
import App from './App.jsx'
import "./styles/note.css"
import "react-quill/dist/quill.snow.css";


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  {/* <StrictMode> */}
    <App />
  {/* </StrictMode> */}
  </BrowserRouter>,
)
