import express, { Router } from 'express';
import { commentController } from './comment.controller';
import auth, { userRole } from '../../middlewere/auth';

const router = express.Router();


router.get('/:commentId', commentController.getCommentByid )
router.get('/author/:authorId', commentController.getCommentByAuthor )

router.post('/',
  auth(userRole.USER, userRole.ADMIN),
   commentController.createComment
)

router.delete(
  '/:commentId',
  auth(userRole.USER,userRole.ADMIN),
  commentController.deleteComment
)

router.patch(
  '/:commentId',
  auth(userRole.USER,userRole.ADMIN),
  commentController.updateComment
)

router.patch(
  '/:commentId/modarate',
  auth(userRole.ADMIN),
  commentController.modarateComment
)

export const commentRouter: Router = router;