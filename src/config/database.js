// TODO: implementar Singleton
class DatabaseConnection {
  static getInstance() {
    return new DatabaseConnection();
  }

  async connect() {
    throw new Error('DatabaseConnection aún no implementado');
  }
}

module.exports = DatabaseConnection;
