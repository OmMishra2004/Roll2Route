## Show all exams for a roll number
- Problem: a student with several exams saw only one.
- Options: keep findOne, or use find and loop over the results.
- Decision: find, with one combined reply.
- How I tested: three fake exams, an unknown number, "abc".
- What I learned: find returns an array, and [] when nothing matches.

## Validating data before deleting
- Problem: old records were deleted before the new file was read, so a bad file could leave the database empty. 
- Decision: read the file first, validate the data and validate each record as well.
- How I tested: bad json,empty json, records without roll number.
- What I learned: how to validate your input data before deleting anything.

## Moving the model to a shared file 
- Problem: seed.js testdata.js and index.js were using mismatching Schema for same data.
- Options: make all of them same or move the model to a shared file
- Decision: moved the model to a shared file.
- How I tested: re-ran the bot and seeding tests on the test database.
- What I learned: Define something once and import it wherever it's needed.