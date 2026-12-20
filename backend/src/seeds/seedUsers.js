const User = require('../models/User');

module.exports = async () =>
  Promise.all(
    [
      { name: 'Admin', email: 'admin@busgo.com', password: 'Admin@123', role: 'admin' },
      { name: 'Station Staff', email: 'staff@busgo.com', password: 'Staff@123', role: 'staff' },
      { name: 'Asha Rider', email: 'user@busgo.com', password: 'User@123', role: 'user', phone: '9800000001' },
    ].map((u) => User.create(u))
  );
