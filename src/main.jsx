import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { InvoiceApp } from './InvoiceApp';


//StrictMode ayuda a detectar errores en el codigo y solo es para desarrollo
createRoot(document.getElementById('root')).render(
  <StrictMode> 
      <InvoiceApp/>
  </StrictMode>,
)
