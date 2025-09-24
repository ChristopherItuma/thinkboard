import mongoose from "mongoose"
import { Note } from "../models/notesModels.js"

export const getAllNotes= async(req,res)=>{
  try {
    const notes = await Note.find().sort({createdAt:-1}) //newest first
    if(notes){
      res.status(200).json({success:true, notes})
    }
  } catch (error) {
    res.status(500).json({message:"internal server error"})
    console.log(error)
  }
}
export const getSingleNote = async(req,res)=>{
  try {
    const singlePost = await Note.findById(req.params.id)
    if(!singlePost){
      return res.status(404).json({message:"not found"})
    }
    return res.status(200).json({success:true, singlePost})
  } catch (error) {
    console.log(error)
  }
}
//create a note
export const createNote= async(req,res)=>{
  const {title, content} = req.body;
  const session =await mongoose.startSession()
  session.startTransaction()
  try {
    const addPost = await Note.create({title, content})
    if(addPost){
      return res.status(201).json({success:true, message:"post created successfully"})
    }
    session.endSession()
  } catch (error) {
    console.log(error)
    session.abortTransaction()
    session.endSession()
  }
}

export const updateNote= async(req,res)=>{
  const {title, content} = req.body
  const session = await mongoose.startSession()
  session.startTransaction()
  try {
    const updateOneNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new:true})
    if(updateNote){
      return res.status(200).json({success:true, message:"post updated successfully", updateOneNote})
    }
  } catch (error) {
    console.log(error)
    session.abortTransaction()
    session.endSession()
  }
}

export const deleteNote= async(req,res)=>{
  try {
    const deleteOneNote = await Note.findByIdAndDelete(req.params.id)
    if(!deleteOneNote){
     return res.status(404).json({success:false, message:"post not found"}) 
    }
    return res.status(200).json({success:true, message:"post deleted"})
  } catch (error) {
    console.log(error)
  }
}