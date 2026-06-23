import { createBrowserRouter } from 'react-router';
import MainLayout from '../MainLayout/MainLayout';
import Home from '../pages/Home/Home';
import Appointment from '../pages/Appointment/Appointment';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout></MainLayout>,
    children: [
      { index: true, Component: Home },
      { path: '/appointment', Component: Appointment },
    ],
  },
]);

export default router;
