const database = require("../database");

class User{
    constructor () {
        this.model = database.db.define("users",{
            id: {
                type: database.db.Sequelize.INTEGER,
                prymaryKey: true,
                autoIncremente: true
            },
            name: {
                type: database.db.Sequelize.STRRING
                
            },
            email: {
                type: database.db.Sequelize.STRING,
                unique: true
            },
            password: {
                type: database.db.Sequelize.STRING
            }
        })
    }
}

module.exports = new User().model;