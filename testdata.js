require('dotenv').config()
const mongoose=require('mongoose')

const Seating=mongoose.model('Seating',new mongoose.Schema({
    rollNo:String,subject:String,room:String
}))

async function run() {
    await mongoose.connect(process.env.MONGO_URI)
    if(mongoose.connection.name !== 'roll2route_test'){
        console.log("Not the test database. Stopping.")
    }else{
        const rollNo='0000000000001'
        await Seating.deleteMany({rollNo})
        await Seating.insertMany([
            { rollNo, subject: 'Maths', room: 'A101' },
            { rollNo, subject: 'DBMS', room: 'B202' },
            { rollNo, subject: 'Operating Systems', room: 'C303' }
        ])
        console.log("Test data added")
    }
    await mongoose.disconnect()
}

run().catch(console.error)