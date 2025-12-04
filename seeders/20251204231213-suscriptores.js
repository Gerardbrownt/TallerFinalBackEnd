'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('suscriptores', [
      {
        nombre: 'Juan Pérez',
        email: 'juan@example.com',
        fecha_registro: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        nombre: 'María López',
        email: 'maria@example.com',
        fecha_registro: new Date(),
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});

    await queryInterface.bulkInsert('suscriptor_inters', [
      { suscriptores_id: 1, intereses_id: 1, createdAt: new Date(), updatedAt: new Date() },
      { suscriptores_id: 1, intereses_id: 3, createdAt: new Date(), updatedAt: new Date() },
      { suscriptores_id: 2, intereses_id: 2, createdAt: new Date(), updatedAt: new Date() },
      { suscriptores_id: 2, intereses_id: 5, createdAt: new Date(), updatedAt: new Date() }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('suscriptor_inters', null, {});
    await queryInterface.bulkDelete('suscriptores', null, {});
  }
};