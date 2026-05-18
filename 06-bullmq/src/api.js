import express from 'express';
import {emailQueue} from './queue.js';

const app=express();
app.use(express.json);

app.post("/welcome-email", async(req,res) => {
    const job = await emailQueue.add(
        "send=welcome-email",
        {
            to:req.body.to,
            name:req.body.name || 'learner',
        },
        {
            attempts:3,
        }
    );
    res.json({message:"Welcome to emailQueue"});
})

app.listen(3000, () => {
    console.log('server running on port 3000');
});