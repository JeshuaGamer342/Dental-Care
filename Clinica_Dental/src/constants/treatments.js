export const TREATMENTS_CATALOG = [
  {
    id: 'odontologia',
    nombre: 'Odontología General',
    descripcion: 'Cuidado integral de tu salud dental'
  },
  {
    id: 'invisalign',
    nombre: 'Invisalign',
    descripcion: 'Ortodoncia invisible con alineadores transparentes'
  },
  {
    id: 'implantes',
    nombre: 'Implantes Dentales',
    descripcion: 'Recupera tus dientes con implantes de titanio'
  },
  {
    id: 'carillas',
    nombre: 'Carillas Dentales',
    descripcion: 'Mejora la estética de tu sonrisa'
  },
  {
    id: 'blanqueamiento',
    nombre: 'Blanqueamiento Dental',
    descripcion: 'Dientes más blancos y brillantes'
  },
  {
    id: 'ortodoncia',
    nombre: 'Ortodoncia',
    descripcion: 'Corrige la posición de tus dientes'
  },
  {
    id: 'endodoncia',
    nombre: 'Endodoncia',
    descripcion: 'Tratamiento de conductos radiculares'
  },
  {
    id: 'periodoncia',
    nombre: 'Periodoncia',
    descripcion: 'Cuida tus encías y previene enfermedades'
  },
  {
    id: 'cirugia',
    nombre: 'Cirugía Oral',
    descripcion: 'Extracciones y procedimientos quirúrgicos'
  }
];

export const normalizeTreatmentKey = (value = '') => {
  return String(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '');
};

export const TREATMENT_NAMES = TREATMENTS_CATALOG.map((item) => item.nombre);
