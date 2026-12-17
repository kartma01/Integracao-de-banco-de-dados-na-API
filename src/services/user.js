const user = require("../model/user")


class ServiceUser {
    async FindAll (){
        return user.FindAll();
    }

    async FinById(id){
        return user.FindByPk(id)
    }

    async Create (name, email, password){
        if (!name){
            throw new Error("Favor informar o nome")
        } else if (!email) {
            throw new Error ("Favor informar um Email")
        } else if (!password){
            throw new Error ("Favor informar uma senha")
        } 
            
        await user.create({
            name, password, email
        })
        
        
    }

    async Update (id, name, email, password){
        const oldUser = await user.FindByPk(id)

        if (!name){
            throw new Error("Favor informar o nome")
        } else if (!email) {
            throw new Error ("Favor informar um Email")
        } else if (!password){
            throw new Error ("Favor informar uma senha")
        } 

        oldUser.name = name
        oldUser.email = email
        oldUser.password
        
        oldUser.save()

        return oldUser
    }

    async Delete(index){
        
    }
}

module.exports = new ServiceUser()