import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import Homepage from '../Pages/Homepage';
import BookBike from '../Pages/BookBike'; 
import BookCar from '../Pages/BookCar';
import BookOther from '../Pages/BookOther';
import MyAppointment from '../Pages/MyAppointment';
import Settings from '../Pages/Setting';
import AdminDashboard from '../Pages/Admin/AdminDashboard';
import ManageUser from '../Pages/Admin/ManageUser';
import ManageBooking from '../Pages/Admin/ManageBooking';
import WorkerDashboard from '../Pages/Worker/WorkerDashboard';
import PublicHomepage from '../Pages/PublicHomepage';
import ProtectedRoute from '../components/ProtectedRoute';

// Review Components
import CreateReview from '../Pages/Review/CreateReview';
import MyReview from '../Pages/Review/MyReview';
import WorkerReviews from '../Pages/Review/WorkerReviews';
import ManageReviews from '../Pages/Review/ManageReviews';
import Reviews from '../Pages/Review/Reviews';

const UserRoute = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<PublicHomepage />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* User routes */}
      <Route path="/user/homepage" element={
        <ProtectedRoute allowedRoles={['user']}>
          <Homepage />
        </ProtectedRoute>
      } />
      <Route path="/user/appointments" element={
        <ProtectedRoute allowedRoles={['user']}>
          <MyAppointment />
        </ProtectedRoute>
      } />
      <Route path="/book-bike" element={
        <ProtectedRoute allowedRoles={['user']}>
          <BookBike />
        </ProtectedRoute>
      } />
      <Route path="/book-car" element={
        <ProtectedRoute allowedRoles={['user']}>
          <BookCar />
        </ProtectedRoute>
      } />
      <Route path="/book-other" element={
        <ProtectedRoute allowedRoles={['user']}>
          <BookOther />
        </ProtectedRoute>
      } />
      
      {/* Settings route - accessible to users and workers */}
      <Route path="/settings" element={
        <ProtectedRoute allowedRoles={['user', 'worker']}>
          <Settings />
        </ProtectedRoute>
      } />
      
      {/* Review routes for users */}
      <Route path="/user/review/create/:appointmentId" element={
        <ProtectedRoute allowedRoles={['user']}>
          <CreateReview />
        </ProtectedRoute>
      } />
      <Route path="/user/my-reviews" element={
        <ProtectedRoute allowedRoles={['user']}>
          <MyReview />
        </ProtectedRoute>
      } />
      
      {/* Worker routes */}
      <Route path="/worker/dashboard" element={
        <ProtectedRoute allowedRoles={['worker']}>
          <WorkerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/worker/bookings" element={
        <ProtectedRoute allowedRoles={['worker']}>
          <WorkerDashboard />
        </ProtectedRoute>
      } />
      <Route path="/worker/reviews" element={
        <ProtectedRoute allowedRoles={['worker']}>
          <WorkerReviews />
        </ProtectedRoute>
      } />
      
      {/* Admin routes */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <AdminDashboard />
        </ProtectedRoute>
      } />
      <Route path="/admin/users" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <ManageUser />
        </ProtectedRoute>
      } />
      <Route path="/admin/booking" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <ManageBooking />
        </ProtectedRoute>
      } />
      <Route path="/admin/reviews" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <ManageReviews />
        </ProtectedRoute>
      } />
      
      {/* Legacy routes for backward compatibility */}
      <Route path="/homepage" element={
        <ProtectedRoute>
          <Homepage />
        </ProtectedRoute>
      } />
      <Route path="/MyAppointments" element={
        <ProtectedRoute>
          <MyAppointment />
        </ProtectedRoute>
      } />
      
      {/* Public review display */}
      <Route path="/reviews" element={<Reviews />} />
    </Routes>
  );
};
  
export default UserRoute;