'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class suscriptores extends Model {
    static associate(models) {
      this.belongsToMany(models.intereses, {
        through: models.suscriptor_inter,
        foreignKey: 'suscriptores_id',
        otherKey: 'intereses_id',
        as: 'intereses'
      });
    }
  }
  suscriptores.init({
    nombre: DataTypes.STRING,
    email: DataTypes.STRING,
    fecha_registro: DataTypes.DATE
  }, {
    sequelize,
    modelName: 'suscriptores',
    timestamps: true
  });
  return suscriptores;
};