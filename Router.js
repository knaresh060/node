const express=require('express');
const st=require('../Controller/Student')
const teach=require('../Controller/Teacher')
const course=require('../Controller/Course')
const router=express.Router();

router.get("/getdata",st.getstudentdata)
router.post("/insertdata",st.insertstudentdata)
router.put("/updatedata/:name",st.updatestudentdata)
router.delete("/deletedata/:name",st.deletestudentdata)

router.post("/insertmanydata",st.insertmanystudentdata)
router.put("/updatemanydata",st.updatemanystudentdata)
router.delete("/deletemanydata",st.deletemanystudentdata)

router.get('/getteacherdata', teach.getteacherdata);
router.post('/insertteacherdata', teach.insertteacherdata);
router.put('/updateteacherdata/:name', teach.updateteacherdata);
router.delete('/deleteteacherdata/:name', teach.deleteteacherdata);

router.get('/getcoursedata', course.getcoursedata);
router.post('/insertcoursedata', course.insertcoursedata);
router.put('/updatecoursedata/:name', course.updatecoursedata);
router.delete('/deletecoursedata/:name', course.deletecoursedata);

module.exports = router