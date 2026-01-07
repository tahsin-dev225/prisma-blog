import express, { Router } from 'express';
import { PostController } from './post.controller';
import auth, { userRole } from '../../middlewere/auth';

const router = express.Router();


router.get('/',  PostController.getAllPost)
router.get('/:postId',  PostController.getPostByid)

router.post('/', auth(userRole.USER), PostController.createPost)

export const postRouter: Router = router;