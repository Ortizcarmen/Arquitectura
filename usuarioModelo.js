// Array para almacenar usuarios (en producción usar base de datos)
let usuarios = [
  { usuario: 'carmen', clave: '12345', correo: 'carmen@ejemplo.com' },
  { usuario: 'admin', clave: 'admin', correo: 'admin@ejemplo.com' }
];

function validarUsuario(usuario, clave) {
  return usuarios.find(u => u.usuario === usuario && u.clave === clave);
}

function existeUsuario(usuario) {
  return usuarios.some(u => u.usuario === usuario);
}

function existeCorreo(correo) {
  return usuarios.some(u => u.correo === correo);
}

function registrarUsuario(usuario, clave, correo) {
  usuarios.push({ usuario, clave, correo });
  return true;
}

module.exports = { 
  validarUsuario, 
  existeUsuario, 
  existeCorreo, 
  registrarUsuario 
};