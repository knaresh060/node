
const database = require("../database/Db");

const getcoursedata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Course").find({}).toArray();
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


const insertcoursedata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Course").insertOne(req.body);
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


const updatecoursedata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Course").updateOne(
            { course_name: req.params.name },
            { $set: req.body }
        );
        if (result.matchedCount > 0) {
            res.send({
                status: 200,
                message: "Course updated successfully",
                data: req.body,
                "result":result
            });
        }
        else {
            res.send({
                status: 404,
                message: "Course not found"
            });
        }
    }
    catch (error) {
        res.send({
            status: 500,
            message: "Something went wrong",
            error: error.message
        });
    }
};



const deletecoursedata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Course").deleteOne({course_name: req.params.name });
        if (result.acknowledged == true && result.deletedCount == 1) 
            {
            res.send({
                status: 200,
                message: "Course deleted successfully",
                "result": result
            });
        }
        else {
            res.send({
                status: 400,
                message: "Something went wrong",
                "result": result
            })
        }
    }
    catch {
        res.send({
            status: 400,
            message: "Something went wrong",
            "result": result
        })

    }
};

module.exports = { getcoursedata, insertcoursedata, updatecoursedata, deletecoursedata };
