const service = require('../services/parqueaderoService');
const repo = require('../repositories/parqueaderoRepository');

class ParqueaderoController {
  getDashboard(req, res) {
    try {
      const stats = repo.getEstadisticas();
      const vehiculosEstacionados = repo.getVehiculosActualmenteEstacionados();
      const tiposVehiculo = repo.getTiposVehiculo();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, stats, vehiculosEstacionados, tiposVehiculo }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  consultarPlaca(req, res, query) {
    try {
      const result = service.consultarPlaca(query.placa);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: result }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getCeldas(req, res) {
    try {
      const celdas = repo.getAllCeldas();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: celdas }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getCeldasDisponibles(req, res, query) {
    try {
      const tipoId = query.tipo || 1;
      const celdas = repo.getCeldasDisponiblesPorTipo(tipoId);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: celdas }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  registrarEntrada(req, res, body) {
    try {
      const result = service.registrarEntrada(body);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  liquidarSalida(req, res, query) {
    try {
      const result = service.liquidarSalida(query.criterio);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: result }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  registrarSalida(req, res, body) {
    try {
      const result = service.registrarSalida(body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getNovedades(req, res) {
    try {
      const novedades = repo.getNovedadesRecientes();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: novedades }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  registrarNovedad(req, res, body) {
    try {
      const result = service.registrarNovedad(body);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getMensualidades(req, res) {
    try {
      const mensualidades = repo.getClientesMensualidad();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: mensualidades }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  cambiarEstadoCelda(req, res, body) {
    try {
      const result = service.cambiarEstadoCelda(body.celda_id, body.estado);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  // ====================================================================
  // ITERACIÓN 2: CONTROLADORES PARA GESTIÓN DE USUARIOS
  // ====================================================================
  getUsuarios(req, res) {
    try {
      const usuarios = service.listarUsuarios();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: usuarios }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getRoles(req, res) {
    try {
      const roles = service.listarRoles();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: roles }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  crearUsuario(req, res, body) {
    try {
      const result = service.crearUsuario(body);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  actualizarUsuario(req, res, body) {
    try {
      const result = service.actualizarUsuario(body.id, body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  toggleEstadoUsuario(req, res, body) {
    try {
      const result = service.toggleEstadoUsuario(body.id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  // ====================================================================
  // ITERACIÓN 2: CONTROLADORES AVANZADOS PARA GESTIÓN DE CELDAS
  // ====================================================================
  crearCelda(req, res, body) {
    try {
      const result = service.crearCelda(body);
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  actualizarCelda(req, res, body) {
    try {
      const result = service.actualizarCelda(body.id, body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  reasignarCelda(req, res, body) {
    try {
      const result = service.reasignarCelda(body.celda_origen_id, body.celda_destino_id);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  // ====================================================================
  // ITERACIÓN 3: CONTROLADORES PARA GESTIÓN DE PAGOS, FACTURACIÓN Y CAJA
  // ====================================================================
  getPagos(req, res, query) {
    try {
      const limit = query && query.limit ? query.limit : 50;
      const pagos = service.getHistorialPagos({ limit });
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: pagos }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getPagoDetalle(req, res, query) {
    try {
      const criterio = query && (query.id || query.recibo);
      const pago = service.getFacturaRecibo(criterio);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: pago }));
    } catch (err) {
      res.writeHead(404, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  procesarPago(req, res, body) {
    try {
      const result = service.procesarPagoEstadia(body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  procesarPagoMensualidad(req, res, body) {
    try {
      const result = service.procesarPagoMensualidad(body);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  getResumenCaja(req, res) {
    try {
      const resumen = service.getResumenCajaActual();
      const cierres = service.getCierresCaja();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, resumen, cierres }));
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }

  cerrarCaja(req, res, body) {
    try {
      const result = service.cerrarCajaTurno(body || {});
      res.writeHead(201, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, data: result, mensaje: 'Cierre de caja registrado exitosamente' }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    }
  }
}

module.exports = new ParqueaderoController();
