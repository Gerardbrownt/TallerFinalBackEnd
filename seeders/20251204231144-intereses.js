'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    const interesesData = [
      "Tecnología",
      "Ciberseguridad",
      "Desarrollo de Software",
      "Inteligencia Artificial",
      "Ciencia de Datos",
      "Blockchain",
      "Internet de las Cosas (IoT)",
      "Marketing Digital",
      "Videojuegos",
      "Finanzas y Criptomonedas"
    ];

    const records = interesesData.map(desc => ({
      descripcion: desc,
      createdAt: new Date(),
      updatedAt: new Date()
    }));

    await queryInterface.bulkInsert('intereses', records, {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('intereses', null, {});
  }
};