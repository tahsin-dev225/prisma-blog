import express, { Router } from 'express';
import { commentController } from './comment.controller';
import auth, { userRole } from '../../middlewere/auth';

const router = express.Router();


router.get('/:commentId', commentController.getCommentByid )

router.post('/',
  auth(userRole.USER, userRole.ADMIN),
   commentController.createComment)

export const commentRouter: Router = router;