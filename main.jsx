import { createRoot } from 'react-dom/client'
import {App} from "./cc3/ccN3/app";
import store from "./cc3/ccN3/store";
import { Provider } from 'react-redux';


createRoot(document.getElementById('root')).render(
  <Provider store={store}><App/></Provider>
)
