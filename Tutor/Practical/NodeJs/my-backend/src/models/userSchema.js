const mongoose = require('mongoose'); // 1. સીધું mongoose પેકેજ ઇમ્પોર્ટ કરો

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number,
    },
    city: {
        type: String,
    },
    skills: {
        type: [String],
    }
},
{
    timestamps: true
});

const User = mongoose.model('User', userSchema); // 2. db.model ને બદલે mongoose.model
module.exports = User; // 3. મોડેલને એક્સપોર્ટ કરવું જરૂરી છે //module from iife() function
