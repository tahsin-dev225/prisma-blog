import express, { Application } from 'express';
import { toNodeHandler } from "better-auth/node";
import { postRouter } from './modules/post/post.router';
import { auth } from './lib/auth';
import cors from 'cors';
import { commentRouter } from './modules/comment/comment.router';
import errorHandler from './middlewere/globalErrorHandler';
import { notFound } from './middlewere/notFound';

const app : Application = express();

app.use(cors({
  origin : process.env.APP_URL || "http://localhost:4000" || "http://localhost:3000",
  credentials : true
}))

app.all("/api/auth/*splat", toNodeHandler(auth));

app.use(express.json());

app.use("/posts", postRouter)
app.use("/comments", commentRouter)


app.get('/', (req,res)=>{
  res.send("hello worlddd")
})

app.use(notFound)

app.use(errorHandler)

export default app;