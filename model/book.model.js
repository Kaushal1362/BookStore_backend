import mongoose from "mongoose";


const booksSchema = new mongoose.Schema({
    title :{
        type : String,
        required : true,
        
    },
    author :{
        type : String,
        required : true,
        
    },
    price :{
        type : Number,
        required : true,
        
        
    },
    desc :{
        type : String,
        required:true
    },
    stock:{
        type : Number,
        required:true
    },
    language:{
        type : String,

        
    },
    imageurl:{
        type : String,  
    }
})

const Book = new mongoose.model('Book',booksSchema);
export default Book;