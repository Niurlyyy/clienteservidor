'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Proyectos', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      grupo: {
        type: Sequelize.STRING
      },
      titulo: {
        type: Sequelize.STRING
      },
      calificacion: {
        type: Sequelize.INTEGER
      }
      // Sin createdAt ni updatedAt
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Proyectos');
  }
};
