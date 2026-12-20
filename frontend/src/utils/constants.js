export const ROLES = { ADMIN: 'admin', STAFF: 'staff', USER: 'user' };
export const STAFF_ROLES = [ROLES.ADMIN, ROLES.STAFF];
export const MAX_SEATS = 6;
export const TAX_PERCENT = 5;

export const STAFF_NAV = [
  {
    heading: 'Operations',
    items: [
      { to: '/', label: 'Dashboard', end: true },
      { to: '/schedules', label: 'Schedules' },
      { to: '/bookings', label: 'Bookings' },
      { to: '/payments', label: 'Payments' },
      { to: '/search', label: 'Book a ticket' },
    ],
  },
  {
    heading: 'Fleet',
    items: [
      { to: '/buses', label: 'Buses' },
      { to: '/drivers', label: 'Drivers' },
      { to: '/maintenance', label: 'Maintenance' },
    ],
  },
  {
    heading: 'Network',
    items: [
      { to: '/routes', label: 'Routes' },
      { to: '/stops', label: 'Stops' },
    ],
  },
  {
    heading: 'Riders',
    items: [
      { to: '/passengers', label: 'Passengers' },
      { to: '/feedback', label: 'Feedback' },
    ],
  },
];

export const USER_NAV = [
  {
    heading: 'Travel',
    items: [
      { to: '/', label: 'Home', end: true },
      { to: '/search', label: 'Find a bus' },
      { to: '/my-bookings', label: 'My bookings' },
    ],
  },
];
