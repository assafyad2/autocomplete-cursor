import mongoose from 'mongoose';

const Schema = mongoose.Schema;
const FieldsSchema = new Schema({
    fieldName: {
        type: String,
        required: true
    },
    id: {
        type: String,
        required: true
    },
    title: {
        type: String,
        required: true 
    },
    createdAt: {
        type: Date,
        required: true 
    },
    updatedAt: {
        type: Date,
        required: false
    },
    parentId: {
        type: String,
        required: false
    }
});


export const Fields = mongoose.model('Fields', FieldsSchema);