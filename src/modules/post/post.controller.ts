import { Request, Response } from "express"
import { PostService } from "./post.service";
import { PostStatus } from "../../../generated/prisma/enums";
import paginationSortingHelper from "../../helpers/paginationSortingHelper";

const createPost = async (req : Request,res:Response)=>{
  try {
    const user = req.user;
    if(!user){
      return res.status(401).json({
        error  : "Unothorized!, No user"
      })
    }
    const result = await PostService.creatPost(req.body, user?.id)
    res.status(201).json(result)
  }catch (error) {
    res.status(400).json({
      error : "post creation failed",
      details : error
    })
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


export const PostController = {
  createPost,
  getAllPost,
  getPostByid
}