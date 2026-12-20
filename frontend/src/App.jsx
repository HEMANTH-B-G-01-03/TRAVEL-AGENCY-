import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import ProtectedRoute from './components/layout/ProtectedRoute';
import { STAFF_ROLES } from './utils/constants';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import SearchTripsPage from './pages/SearchTripsPage';
import BookTicketPage from './pages/BookTicketPage';
import MyBookingsPage from './pages/MyBookingsPage';
import NotFoundPage from './pages/NotFoundPage';
import BusListPage from './pages/BusListPage';
import BusFormPage from './pages/BusFormPage';
import RouteListPage from './pages/RouteListPage';
import RouteFormPage from './pages/RouteFormPage';
import StopListPage from './pages/StopListPage';
import StopFormPage from './pages/StopFormPage';
import DriverListPage from './pages/DriverListPage';
import DriverFormPage from './pages/DriverFormPage';
import ScheduleListPage from './pages/ScheduleListPage';
import ScheduleFormPage from './pages/ScheduleFormPage';
import BookingListPage from './pages/BookingListPage';
import BookingFormPage from './pages/BookingFormPage';
import PassengerListPage from './pages/PassengerListPage';
import PassengerFormPage from './pages/PassengerFormPage';
import PaymentListPage from './pages/PaymentListPage';
import PaymentFormPage from './pages/PaymentFormPage';
import MaintenanceListPage from './pages/MaintenanceListPage';
import MaintenanceFormPage from './pages/MaintenanceFormPage';
import FeedbackListPage from './pages/FeedbackListPage';
import FeedbackFormPage from './pages/FeedbackFormPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="search" element={<SearchTripsPage />} />
          <Route path="book/:scheduleId" element={<BookTicketPage />} />
          <Route path="my-bookings" element={<MyBookingsPage />} />

          <Route element={<ProtectedRoute roles={STAFF_ROLES} />}>
          <Route path="buses" element={<BusListPage />} />
          <Route path="buses/new" element={<BusFormPage />} />
          <Route path="buses/:id/edit" element={<BusFormPage />} />
          <Route path="routes" element={<RouteListPage />} />
          <Route path="routes/new" element={<RouteFormPage />} />
          <Route path="routes/:id/edit" element={<RouteFormPage />} />
          <Route path="stops" element={<StopListPage />} />
          <Route path="stops/new" element={<StopFormPage />} />
          <Route path="stops/:id/edit" element={<StopFormPage />} />
          <Route path="drivers" element={<DriverListPage />} />
          <Route path="drivers/new" element={<DriverFormPage />} />
          <Route path="drivers/:id/edit" element={<DriverFormPage />} />
          <Route path="schedules" element={<ScheduleListPage />} />
          <Route path="schedules/new" element={<ScheduleFormPage />} />
          <Route path="schedules/:id/edit" element={<ScheduleFormPage />} />
          <Route path="bookings" element={<BookingListPage />} />
          <Route path="bookings/new" element={<BookingFormPage />} />
          <Route path="bookings/:id/edit" element={<BookingFormPage />} />
          <Route path="passengers" element={<PassengerListPage />} />
          <Route path="passengers/new" element={<PassengerFormPage />} />
          <Route path="passengers/:id/edit" element={<PassengerFormPage />} />
          <Route path="payments" element={<PaymentListPage />} />
          <Route path="payments/new" element={<PaymentFormPage />} />
          <Route path="payments/:id/edit" element={<PaymentFormPage />} />
          <Route path="maintenance" element={<MaintenanceListPage />} />
          <Route path="maintenance/new" element={<MaintenanceFormPage />} />
          <Route path="maintenance/:id/edit" element={<MaintenanceFormPage />} />
          <Route path="feedback" element={<FeedbackListPage />} />
          <Route path="feedback/new" element={<FeedbackFormPage />} />
          <Route path="feedback/:id/edit" element={<FeedbackFormPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
