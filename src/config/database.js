const mongoose = require('mongoose');

let instance = null;

class DatabaseConnection {
  constructor() {
    if (instance) {
      return instance;
    }
    this.connection = null;
    this.isConnected = false;
    this.id = Date.now();
    instance = this;
  }

  static getInstance() {
    if (!instance) {
      new DatabaseConnection();
    }
    return instance;
  }

  async connect() {
    if (this.isConnected) {
      return;
    }
    await mongoose.connect(process.env.MONGODB_URI);
    this.connection = mongoose.connection;
    this.isConnected = true;
    console.log('MongoDB conectado — instancia única activa');
  }

  getStatus() {
    return {
      connected: this.isConnected,
      host: mongoose.connection.host || null,
    };
  }
}

module.exports = DatabaseConnection;
