'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class suscriptor_inter extends Model {
    static associate(models) {
    }
  }
  suscriptor_inter.init({
    intereses_id: DataTypes.INTEGER,
    suscriptores_id: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'suscriptor_inter',
    timestamps: true
  });
  return suscriptor_inter;
};