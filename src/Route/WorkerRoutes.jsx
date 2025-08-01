import React from 'react';
import { Routes, Route } from 'react-router-dom';

import WorkerDashboard from '../Pages/Worker/WorkerDashboard';


const WorkerRoute = () => {
    return (
        <Routes>
            <Route path="/Worker/worker-dashboard" element={<WorkerDashboard />} />
        </Routes>
    )
}

export default WorkerRoute;