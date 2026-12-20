const Bus = require('../models/Bus');
const Driver = require('../models/Driver');

module.exports = async () => {
  const buses = await Bus.insertMany([
    { registrationNumber: 'KA01AB1001', model: 'Volvo 9400', capacity: 40, type: 'AC', manufactureYear: 2021 },
    { registrationNumber: 'KA01AB1002', model: 'Scania Metrolink', capacity: 36, type: 'Luxury', manufactureYear: 2022 },
    { registrationNumber: 'KA05CD2003', model: 'Ashok Leyland Sleeper', capacity: 30, type: 'Sleeper', manufactureYear: 2020 },
    { registrationNumber: 'KA09EF3004', model: 'Tata Starbus', capacity: 45, type: 'NonAC', manufactureYear: 2019 },
  ]);
  const drivers = await Driver.insertMany([
    { name: 'Ravi Kumar', licenseNumber: 'DL-KA-0001', phone: '9811100001', experienceYears: 12, assignedBus: buses[0]._id },
    { name: 'Suresh Gowda', licenseNumber: 'DL-KA-0002', phone: '9811100002', experienceYears: 8, assignedBus: buses[1]._id },
    { name: 'Imran Pasha', licenseNumber: 'DL-KA-0003', phone: '9811100003', experienceYears: 15, assignedBus: buses[2]._id },
    { name: 'Mohan Das', licenseNumber: 'DL-KA-0004', phone: '9811100004', experienceYears: 5 },
  ]);
  return { buses, drivers };
};
