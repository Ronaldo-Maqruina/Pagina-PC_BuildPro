/**
 * Middleware de Autenticación para Admin
 * Verifica que el usuario tenga permisos de administrador
 */

// Credenciales de admin (en producción, usar variables de entorno y base de datos)
const ADMIN_CREDENTIALS = {
  email: process.env.ADMIN_EMAIL || 'admin@pcbuilds.com',
  token: process.env.ADMIN_TOKEN || 'admin-token-secret-key-123'
};

/**
 * Middleware para verificar autenticación de admin
 * Espera un header Authorization: Bearer <token>
 */
export const verifyAdminAuth = (req, res, next) => {
  try {
    // Obtener token del header
    const authHeader = req.headers.authorization;
    
    console.log('🔐 Auth middleware check:', {
      authHeader: authHeader ? 'Presente' : 'Falta',
      method: req.method,
      path: req.path
    });
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      console.log('❌ Error: Auth header inválido o falta');
      return res.status(401).json({
        success: false,
        error: 'Acceso denegado. Token de autenticación requerido',
        details: [{ message: 'Header Authorization no encontrado o inválido' }]
      });
    }

    // Extraer token
    const token = authHeader.slice(7); // Remover "Bearer "

    // Validar token
    if (token !== ADMIN_CREDENTIALS.token) {
      console.log('❌ Error: Token inválido', {
        expected: ADMIN_CREDENTIALS.token.slice(0, 10) + '...',
        received: token.slice(0, 10) + '...'
      });
      return res.status(403).json({
        success: false,
        error: 'Acceso denegado. Token inválido o expirado',
        details: [{ message: 'No tienes permisos para realizar esta acción' }]
      });
    }

    console.log('✅ Token validado correctamente');
    // Token válido, continuar
    req.adminAuthenticated = true;
    req.adminEmail = ADMIN_CREDENTIALS.email;
    next();
  } catch (error) {
    console.log('❌ Error en auth middleware:', error.message);
    return res.status(500).json({
      success: false,
      error: 'Error en verificación de autenticación',
      details: [{ message: error.message }]
    });
  }
};

/**
 * Middleware opcional para logs de admin
 */
export const logAdminAction = (action) => {
  return (req, res, next) => {
    if (req.adminAuthenticated) {
      console.log(`[ADMIN ACTION] ${action} - ${new Date().toISOString()}`);
    }
    next();
  };
};
