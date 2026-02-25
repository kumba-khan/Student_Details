CRUD Testing with MongoDB

In this assignment, I tested the CRUD functionality of my Student Profile API built using Express, ES modules,
and MongoDB with Mongoose. I created five student records using POST requests and 
verified that each student was stored in the MongoDB database with a unique _id. 
I retrieved all students using a GET request and confirmed that all records were returned correctly.

I also tested retrieving a single student using valid and invalid IDs.
The API correctly returned a 200 status for valid IDs, a 400 status for invalid ID format,
and a 404 status when the student was not found.
I updated one student’s email and course using a PUT request and verified the changes. 
Finally, I deleted a student and confirmed successful deletion by attempting to retrieve
the same student again, which returned a 404 error. All CRUD operations functioned correctly
with database integration.
