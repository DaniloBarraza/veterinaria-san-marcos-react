const USUARIOS = [
  {
    usuario: 'recepcion',
    clave: 'recepcion123',
    nombre: 'Camila Vidal',
    rol: 'Recepcionista',
    modulos: ['inicio', 'citas', 'fichas'],
  },
  {
    usuario: 'veterinario',
    clave: 'veterinario123',
    nombre: 'Dr. Andrés Soto',
    rol: 'Médico Veterinario',
    modulos: ['inicio', 'fichas', 'vacunacion'],
  },
  {
    usuario: 'admin',
    clave: 'admin123',
    nombre: 'Marcela Rivas',
    rol: 'Administradora',
    modulos: ['inicio', 'citas', 'fichas', 'vacunacion', 'reportes'],
  },
];

export default USUARIOS;
