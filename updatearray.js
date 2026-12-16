

const fs = require('fs');

// Read existing JSON file
fs.readFile('students.json', 'utf8', function(err, data) {

    if(err)
    {
        console.log(err);
    }
    else
    {
        // Convert JSON string into JavaScript array
        let students = JSON.parse(data);

        // Create new student object
        let newstudent = {
            id: 3,
            name: "Amit",
            age: 23,
            mobile: "9876543212"
        };

        // Add new object into array
        students.push(newstudent);

        // Convert array into JSON string and save
        fs.writeFile('students.json', JSON.stringify(students, null, 4), function(err) {

            if(err)
            {
                console.log(err);
            }
            else
            {
                console.log("Student added successfully");
            }

        });
    }

});