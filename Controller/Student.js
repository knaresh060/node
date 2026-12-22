const database = require("../database/Db");

const getstudentdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Student").find({}).toArray();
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




const insertstudentdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Student").insertOne(req.body);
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
                "message": "something went wrong",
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




const updatestudentdata = async (req, res) => {
    try{      
    let db = await database();
    const result = await db.collection("Student").updateOne({name:req.params.name},{$set: req.body});
     const student = await db.collection("Student").findOne({
                name: req.params.name
            });
      if (result.matchedCount > 0) {
         
        res.send({
            status: 200,
            message: result.modifiedCount > 0
                ? "Data updated successfully"
                : "No changes required",
            data: req.body,
            result:student,result
            
        });
    }
    else {
        res.status(404).send({
            status: 404,
            message: "Student not found",
            result: result,
            dta:student,
        });
    }
}
catch (error) {
    res.status(500).send({
        status: 500,
        message: "Something went wrong",
        error: error.message,
        rs:student,
    });
}
}




const deletestudentdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Student").deleteOne({ name: req.params.name });
        if (result.acknowledged == true && result.deletedCount == 1) {
            res.send({
                "status": 200,
                "message": "data deleted successfully",
                "result": result
            })
        }
        else {
            res.send({
                "status": 400,
                "message": "something went wrong",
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



const insertmanystudentdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Student").insertMany(req.body);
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
                "message": "something went wrong",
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


const updatemanystudentdata = async (req, res) => {
    try{      
    let db = await database();
    const result = await db.collection("Student").updateMany({ name: { $in: req.body.names } },
            { $set: req.body.data });
    const student = await db.collection("Student").find({ name:{$in:req.body.names}}).toArray();
      if (result.matchedCount > 0) {
         
        res.send({
            status: 200,
            message: result.modifiedCount > 0
                ? "Data updated successfully"
                : "No changes required",
           updatedStudents: student,

    matchedCount: result.matchedCount,
    modifiedCount: result.modifiedCount  
        });
    }
    else {
        res.status(404).send({
            status: 404,
            message: "Student not found",
            result: result,
            data:student,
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
}



const deletemanystudentdata = async (req, res) => {
    try {
        let db = await database();
        const result = await db.collection("Student").deleteMany({ name:{$in:req.body.name} },
            { $set: req.body.data });
        if (result.acknowledged == true && result.deletedCount == 1) {
            res.send({
                "status": 200,
                "message": "data deleted successfully",
                "result": result
            })
        }
        else {
            res.send({
                "status": 400,
                "message": "something went wrong",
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


module.exports = { getstudentdata, insertstudentdata, updatestudentdata, deletestudentdata ,
    insertmanystudentdata,updatemanystudentdata,deletemanystudentdata}