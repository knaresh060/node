
const database = require("../database/Db");

const getteacherdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Teacher").find({}).toArray();
        res.send({
            "status": 200,
            "message": result
        })
    }
    catch (err) {
        console.log(err);
        res.send({
            "status": 400,
            "message": err
        })
    }
}


const insertteacherdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Teacher").insertOne(req.body);
        if (result.acknowledged == true) {
            res.send({
                "status": 200,
                "message": "data inserted successfully",
                "data": req.body,
                "result": result
            })
        }
        else {
            res.send({
                "status": 400,
                "message": "data inserted successfully",
                "result": result
            })
        }
    }
    catch (err) {
        console.log(err);
        res.send({
            "status": 400,
            "message": err,

        })
    }
}



const updateteacherdata = async (req, res) => {
    try {
        let db = await database();

        const result = await db.collection("Teacher").updateOne(
            { name: req.params.name },{$set: req.body })

        if (result.matchedCount > 0) {

            res.send({
                status: 200,
                message: "Teacher updated successfully",
                data: req.body,
                "result":result
            });
        }
        else {
            res.status(404).send({
                status: 404,
                message: "Teacher not found"
            });
        }
    }
    catch (error) {
        res.status(500).send({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};



const deleteteacherdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Teacher").deleteOne({ name: req.params.name });
        if (result.acknowledged == true && result.deletedCount == 1) {
            res.send({
                status: 200,
                message: "Teacher deleted successfully",
                "result": result
            });
        }
        else {

            res.send({
                "status": 400,
                "message": "Something went wrong",
                "result": result
            })
        }
    }
    catch (err) {
        console.log(err);
        res.send({
            "status": 400,
            "message": err
        })
    }
};



module.exports = {
    getteacherdata,
    insertteacherdata,
    updateteacherdata,
    deleteteacherdata
};
