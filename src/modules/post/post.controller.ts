import { NextFunction, Request, Response } from "express"
import { PostService } from "./post.service";
import { PostStatus } from "../../../generated/prisma/enums";
import paginationSortingHelper from "../../helpers/paginationSortingHelper";
import { userRole } from "../../middlewere/auth";

const createPost = async (req : Request,res:Response, next : NextFunction)=>{
  try {
    const user = req.user;
    if(!user){
      return res.status(401).json({
        error  : "Unothorized!, No user"
      })
    }
    const result = await PostService.creatPost(req.body, user?.id)
    res.status(201).json(result)
  }catch (e) {
    next(e)
  }
}


const getAllPost = async (req: Request, res: Response) => {
    try {
      const { search } = req.query
      const searchString = typeof search === 'string' ? search : undefined

      const tags = req.query.tags ? (req.query.tags as string).split(",") : [];

      // true or false
      const isFeatured = req.query.isFeatured
        ? req.query.isFeatured === 'true'
            ? true
            : req.query.isFeatured === 'false'
                ? false
                : undefined
        : undefined

      const status = req.query.status as PostStatus | undefined

      const authorId = req.query.authorId as string | undefined

      const {page,limit, skip,sortBy, sortOrder} = paginationSortingHelper(req.query)

      const result = await PostService.getAllPost({ search: searchString, tags, isFeatured, status, authorId, page, limit, skip,sortBy,sortOrder })
      res.status(200).json(result)
    } catch (e) {
      res.status(400).json({
          error: "Retrive post data failed",
          details: e
      })
    }
}


const getMyPost = async (req : Request, res : Response) =>{
    try {
      const user = req.user;
      if(!user){
        throw new Error("Yor are unauthorize.")
      }
      const result = await PostService.getMyPost(user?.id as string);
      res.status(200).json(result)
    } catch (error) {
      res.status(400).json({
        error : "My Post Data retrive failed",
        details : error
      })
    }
}


const getPostByid = async (req : Request, res : Response) =>{
    try {
      const {postId} = req.params;
console.log(postId);
      if(!postId){
        throw new Error("Post id is required!")
      }

      const result = await PostService.getPostByid(postId);
      res.status(200).json(result)
    } catch (error) {
      res.status(400).json({
        error : "Data retrive failed",
        details : error
      })
    }
}

const updatePost = async (req : Request, res : Response,next : NextFunction) =>{
    try {
      const user = req.user;
      console.log(user);
      if(!user){
        throw new Error("Yor are unauthorize.")
      }
      const {postId} = req.params;
      const isAdmin = user.role === userRole.ADMIN
      const result = await PostService.updatePost(postId as string, req.body, user.id, isAdmin);
      res.status(200).json(result)
    } catch (e) {
      next(e)
    }
}

const deletePost = async (req : Request, res : Response) =>{
  try {
    const user = req.user;
    console.log(user);
    if(!user){
      throw new Error("Yor are unauthorize.")
    }
    const {postId} = req.params;
    const isAdmin = user.role === userRole.ADMIN
    const result = await PostService.deletePost(postId as string, user.id, isAdmin);
    res.status(200).json(result)
  } catch (e) {
    const errorMessage = (e instanceof Error) ? e.message : "Delete post feild"
    res.status(400).json({
      error : errorMessage,
      details : e
    })
  }
}

const getStats = async (req : Request, res : Response) =>{
  try {
    const result = await PostService.getStats();
    res.status(200).json(result)
  } catch (e) {
    const errorMessage = (e instanceof Error) ? e.message : "Stats of post feild"
    res.status(400).json({
      error : errorMessage,
      details : e
    })
  }
}


export const PostController = {
  createPost,
  getAllPost,
  getPostByid,
  getMyPost,
  updatePost,
  deletePost,
  getStats
}