const serviceUser = require('../services/user')


class ApiUser {

    async FindAll(_,res) {
        try{
            const result = await serviceUser.FindAll
            res.status(201).send({ result })
        }catch (error) {
            res.status(500).send({msg: error.message})
        }
    };

    async FindByIndex(req,res) {
        try{
            const {id} = req.param
            const result = await serviceUser.FinById(id)

            res.status(201).send({result})
        }catch (error) {
            res.status(500).send({msg: error.message})
        }
    };

    async Create(req,res) {
        try{
            const {name, password, email} = req.body;
            await serviceUser.Create(name, email, password )

            res.status(201).send()
        }catch (error) {
            res.status(500).send({msg: error.message})
        }
    }

    async Update(req,res) {
        try{
            const {id} = req.param;
            const {name, password, email} = req.body;
            const result = await serviceUser.Update(id,name, password, email)

            res.status(200).send({result})
        }catch (error) {
            res.status(500).send({msg: error.message})
        }
    }

    async Delete(req,res) {
        try{
            const {id} = req.param;
            await serviceUser.Delete(id)

            res.status(204).send()
        }catch (error) {
            res.status(500).send({msg: error.message})
        }
    }

}


module.exports = new ApiUser()
