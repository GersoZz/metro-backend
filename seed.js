require('dotenv').config();
const mongoose = require('mongoose');
const DatabaseConnection = require('./src/config/database');
const VehicleBuilder = require('./src/patterns/VehicleBuilder');
const Vehicle = require('./src/models/Vehicle');
const Route = require('./src/models/Route');
const Alert = require('./src/models/Alert');

const vehicles = [
  new VehicleBuilder('A2F-741', 'ART-1042', 'Bus Articulado')
    .withConsortium('Lima Vías Express')
    .withKm(145230)
    .withState('Operativo')
    .withLastReviewDate(new Date('2023-10-12'))
    .build(),

  new VehicleBuilder('B4C-129', 'ALI-802', 'Alimentador')
    .withConsortium('Transvial Lima')
    .withKm(89450)
    .withState('En Taller')
    .withLastReviewDate(new Date('2023-10-24'))
    .withNotes('Cambio de frenos programado')
    .build(),

  new VehicleBuilder('C1P-882', 'ART-2015', 'Bus Articulado')
    .withConsortium('Perú Masivo')
    .withKm(210050)
    .withState('Alerta')
    .withLastReviewDate(new Date('2023-06-05'))
    .withNotes('Falla motor detectada')
    .build(),

  new VehicleBuilder('D3K-504', 'ART-1187', 'Bus Articulado')
    .withConsortium('Lima Vías Express')
    .withKm(98120)
    .withState('Operativo')
    .build(),

  new VehicleBuilder('E7H-219', 'ALI-913', 'Alimentador')
    .withConsortium('Perú Masivo')
    .withKm(76880)
    .withState('Operativo')
    .build(),

  new VehicleBuilder('F9M-640', 'ART-2231', 'Bus Articulado')
    .withConsortium('Transvial Lima')
    .withKm(182400)
    .withState('En Taller')
    .build(),

  new VehicleBuilder('G2B-071', 'ALI-445', 'Alimentador')
    .withConsortium('Lima Vías Express')
    .withKm(54300)
    .withState('Operativo')
    .build(),

  new VehicleBuilder('Z9X-999', 'ALI-001', 'Alimentador')
    .build(),
];

const routes = [
  { code: 'TR-A', name: 'Ruta A — Naranjal ↔ Matellini', type: 'Troncal', stops: 38, lengthKm: 33.2, frequencyMin: 3, buses: 62, state: 'Activa' },
  { code: 'TR-B', name: 'Ruta B — Naranjal ↔ Ramón Castilla', type: 'Troncal', stops: 26, lengthKm: 21.5, frequencyMin: 4, buses: 44, state: 'Activa' },
  { code: 'TR-C', name: 'Ruta C — Izaguirre ↔ Estadio Nacional', type: 'Troncal', stops: 22, lengthKm: 18.9, frequencyMin: 5, buses: 36, state: 'En Revisión' },
  { code: 'EX-1', name: 'Expreso 1 — Naranjal ↔ Central', type: 'Expreso', stops: 9, lengthKm: 16.0, frequencyMin: 6, buses: 18, state: 'Activa' },
  { code: 'AL-12', name: 'Alimentador 12 — Naranjal ↔ Puente Piedra', type: 'Alimentador', stops: 24, lengthKm: 11.8, frequencyMin: 8, buses: 20, state: 'Activa' },
];

const alerts = [
  { title: 'Falla Motor - Bus 4022', description: 'Ruta troncal Sur. Detenido en Estación Central.', unit: 'ART-1042', route: 'TR-A', tone: 'danger' },
  { title: 'Desvío Ruta B', description: 'Congestión severa en Av. Principal. Retraso est. 15 min.', route: 'TR-B', tone: 'warning' },
  { title: 'Pérdida señal GPS', description: 'Unidad 1055 no reporta posición hace 5 minutos.', unit: 'ALI-802', tone: 'danger' },
  { title: 'Mantenimiento programado', description: 'Bus ART-2231 entra a taller mañana 08:00.', unit: 'ART-2231', tone: 'info' },
];

async function seed() {
  console.log('Conectando a MongoDB...');
  await DatabaseConnection.getInstance().connect();

  console.log('Limpiando colecciones...');
  await Promise.all([Vehicle.deleteMany({}), Route.deleteMany({}), Alert.deleteMany({})]);

  console.log('Creando vehículos con VehicleBuilder...');
  const createdVehicles = await Vehicle.insertMany(vehicles);
  createdVehicles.forEach(v => {
    console.log(`   ✓ ${v.plate} (${v.vehicleId}) — ${v.type} [${v.state}]`);
  });

  console.log(`Creando rutas... (${routes.length} rutas)`);
  await Route.insertMany(routes);

  console.log(`Creando alertas... (${alerts.length} alertas)`);
  await Alert.insertMany(alerts);

  console.log(`Seed completado: ${createdVehicles.length} vehículos, ${routes.length} rutas, ${alerts.length} alertas`);
  await mongoose.disconnect();
}

seed().catch(err => {
  console.error('Error en seed:', err.message);
  process.exit(1);
});
