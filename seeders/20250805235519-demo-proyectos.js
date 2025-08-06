'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('Proyectos', [
      { grupo: 'A1', titulo: 'Sistema de Ventas', calificacion: 9 },
      { grupo: 'B2', titulo: 'App de Rutas', calificacion: 10 }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Proyectos', null, {});
  }
};
