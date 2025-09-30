const express = require('express');
const router = express.Router();
const { validarUsuario, existeUsuario, existeCorreo, registrarUsuario } = require('../Modelo/usuarioModelo');

// Ruta GET para mostrar la página de inicio de sesión
router.get('/', (req, res) => {
  res.render('inicioSesion', { error: null });
});

// Ruta POST para manejar el inicio de sesión
router.post('/', (req, res) => {
  const { usuario, clave } = req.body;

  const usuarioValido = validarUsuario(usuario, clave);

  if (!usuarioValido) {
    return res.render('inicioSesion', { 
      error: 'Usuario o contraseña incorrectos' 
    });
  }

  // Si las credenciales son correctas, redirige al panel
  res.redirect(`/panel?usuario=${usuario}`);
});

// Ruta GET para mostrar el formulario de registro
router.get('/registro', (req, res) => {
  res.render('registro', { error: null, success: null });
});

// Ruta POST para manejar el registro de nuevos usuarios
router.post('/registro', (req, res) => {
  const { usuario, clave, confirmarClave, correo } = req.body;

  // Validaciones
  if (!usuario || !clave || !confirmarClave || !correo) {
    return res.render('registro', { 
      error: 'Todos los campos son obligatorios',
      success: null 
    });
  }

  if (clave !== confirmarClave) {
    return res.render('registro', { 
      error: 'Las contraseñas no coinciden',
      success: null 
    });
  }

  if (clave.length < 4) {
    return res.render('registro', { 
      error: 'La contraseña debe tener al menos 4 caracteres',
      success: null 
    });
  }

  if (existeUsuario(usuario)) {
    return res.render('registro', { 
      error: 'El usuario ya existe',
      success: null 
    });
  }

  if (existeCorreo(correo)) {
    return res.render('registro', { 
      error: 'El correo ya está registrado',
      success: null 
    });
  }

  // Registrar el usuario
  registrarUsuario(usuario, clave, correo);

  // Redirigir al login con mensaje de éxito
  res.render('inicioSesion', { 
    error: null,
    success: '¡Registro exitoso! Ahora puedes iniciar sesión' 
  });
});

// Ruta GET para el panel principal
router.get('/panel', (req, res) => {
  const usuario = req.query.usuario || 'Usuario';
  res.render('panel', { usuario });
});

module.exports = router;