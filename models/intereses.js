'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class intereses extends Model {
    static associate(models) {
      this.belongsToMany(models.suscriptores, {
        through: models.suscriptor_inter,
        foreignKey: 'intereses_id',
        otherKey: 'suscriptores_id',
        as: 'suscriptores'
      });
    }
  }
  intereses.init({
    descripcion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'intereses',
    timestamps: true
  });
  return intereses;
};