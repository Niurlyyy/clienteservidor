'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Proyecto extends Model {
    static associate(models) {}
  }
  Proyecto.init({
    grupo: DataTypes.STRING,
    titulo: DataTypes.STRING,
    calificacion: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Proyecto',
    timestamps: false  // <--- IMPORTANTE: desactiva timestamps
  });
  return Proyecto;
};
