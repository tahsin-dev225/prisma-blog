import { Request, Response } from "express";
import { commentService } from "./comment.service"

const createComment = async (req : Request,res:Response)=>{
  try {
    const user = req.user;
    req.body.authorId = user?.id;
    const result = await commentService.createComment(req.body);
    res.status(201).json(result)
  }catch (error) {
    res.status(400).json({
      error : "Comment creation failed",
      details : error
    })
  }

}


const getCommentByid = async (req : Request, res : Response) =>{
    try {
      const {commentId} = req.params;
      if(!commentId){
        throw new Error("Comment id is required!")
      }

      const result = await commentService.getCommentById(commentId);
      res.status(200).json(result)
    } catch (error) {
      res.status(400).json({
        error : "Comment Data retrive failed",
        details : error
      })
    }
}

export const commentController = {
  createComment,
  getCommentByid
}