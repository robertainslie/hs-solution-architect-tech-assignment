import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import ContactsPage from './pages/ContactsPage';
import DealsPage from './pages/DealsPage';
import AIAssistantPage from './pages/AIAssistantPage';

const App = () => {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/contacts" element={<ContactsPage />} />
                    <Route path="/deals" element={<DealsPage />} />
                    <Route path="/ai-assistant" element={<AIAssistantPage />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
};

export default App;
