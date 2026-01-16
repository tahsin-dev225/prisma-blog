import express, { Router } from 'express';
import { PostController } from './post.controller';
import auth, { userRole } from '../../middlewere/auth';

const router = express.Router();


router.get(
  '/',  
  PostController.getAllPost
)

router.get(
  '/stats',
  auth(userRole.ADMIN ),  
  PostController.getStats
)

router.get(
  '/my-posts', 
  auth(userRole.USER,userRole.ADMIN), 
  PostController.getMyPost
)

router.get(
  '/:postId',  
  PostController.getPostByid
)

router.post(
  '/', 
  auth(userRole.USER,userRole.ADMIN), 
  PostController.createPost
)

router.patch(
  '/:postId', 
  auth(userRole.USER,userRole.ADMIN), 
  PostController.updatePost
)

export const postRouter: Router = router;