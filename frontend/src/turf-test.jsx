
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import TurfPage from './TurfPage.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <TurfPage />
    </StrictMode>
);
