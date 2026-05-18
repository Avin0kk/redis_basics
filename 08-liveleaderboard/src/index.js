import express from 'express';
import Redis from 'ioredis';

const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');


//INCREMENTS THE USER'S SCORE 
app.post('/leaderboard/score', async(req,res) => {
    const {userId, score} = req.body;

    if(!userId || score === undefined) {
        return res.status(400).json({message : "Invalid input"});
    }

    await redis.zincrby(
        "leaderboard",
        score,
        userId
    );

    const updatedScore = await redis.zscore(
        "leaderboard",
        userId
    );

    res.json({updatedScore:`The updated user's score is ${updatedScore}`});
});


//INCREMENTS THE VIEW OF A USER
app.post('/post/:id/view', async(req,res) => {
    const {id} = req.params;
    if(!id) return res.status(400).json({message:"User not found or does not exists"});
    const views = await redis.incr(`post:${id}:views`);

    res.json({
        message: ` Views incremented successfully `,
        totalViews: views
    });
    
});


//RETURNS THE TOP 10 OF THE LEADERBOARD
app.get('/leaderboard', async(req,res) => {
    const leaderboard = await redis.zrevrange(
        "leaderboard",
        0,
        9,
        "WITHSCORES"
    );

    const formattedLeaderboard = [];

    for(let i = 0; i < leaderboard.length; i += 2) {

        formattedLeaderboard.push({
          userId: leaderboard[i],
         score: Number(leaderboard[i + 1])
        });
    }

    res.json({
        leaderboard: formattedLeaderboard
    });

});


//RETURNS THE RANK OF THE USER
app.get('/leaderboard/:userId/rank', async(req,res) => {
    const {userId} = req.params;
    const rank = await redis.zrank(
        "leaderboard",
        userId
    );

    res.json({
        message : `The rank of the user is ${rank}`
    });
});

app.get('/health-check', async(req,res) => {
    return res.status(200).json({message:"Server running"});
});


//DELETES THE USER BY ID
app.delete('/deleteUserById/:userId', async(req,res) => {
    const { userId } = req.params;
    await redis.zrem(
        "leaderboard",
        userId
    );

    res.json({message:`Removed ${userId} user from leaderboard`});
})


//DELETES THE ENTIRE LEADERBOARD
app.delete('/deleteLeaderboard', async(req,res) => {
    await redis.del("leaderboard");
    res.json({message:"Entire leaderboard deleted"});
})


app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
})