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

const getCommentByAuthor = async (req : Request, res : Response) =>{
    try {
      const {authorId} = req.params;
      if(!authorId){
        throw new Error("Author id is required!")
      }

      const result = await commentService.getCommentByAuthor(authorId);
      res.status(200).json(result)
    } catch (error) {
      res.status(400).json({
        error : "Comment Data of author retrive failed",
        details : error
      })
    }
}

const deleteComment = async (req : Request, res : Response) =>{
    try {
      const {commentId} = req.params;
      const user = req.user;


      const result = await commentService.deleteComment(commentId as string, user?.id as string);
      res.status(200).json(result)
    } catch (error) {
      res.status(400).json({
        error : "Comment delete failed",
        details : error
      })
    }
}

const updateComment = async (req : Request, res : Response) =>{
    try {
      const {commentId} = req.params;
      const user = req.user;


      const result = await commentService.updateComment(commentId as string,req.body, user?.id as string);
      res.status(200).json(result)
    } catch (error) {
      res.status(400).json({
        error : "Comment update failed",
        details : error
      })
    }
}

const modarateComment = async (req : Request, res : Response) =>{
    try {
      const {commentId} = req.params;

      const result = await commentService.modarateComment(commentId as string,req.body);
      res.status(200).json(result)
    } catch (e) {

      const errorMessage = (e instanceof Error) ? e.message : "Comment update feild"
      res.status(400).json({
        error : errorMessage,
        details : e
      })
    }
}


export const commentController = {
  createComment,
  getCommentByid,
  getCommentByAuthor,
  deleteComment,
  updateComment,
  modarateComment
}