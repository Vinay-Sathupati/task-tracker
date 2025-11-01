const express = require('express')
const jwt = require('jsonwebtoken')
const router = express.Router()

const secret_key = process.env.secret_key;


//Middleware - JWT Authorization Check
const authenticateToken = (request, response, next) =>{
    const authHeader = request.headers['authorization'];
    let token;
    if (authHeader !== undefined){
        token = authHeader.split(" ")[1];
    }
    if (token === undefined){
        response.status(401).json({error: 'Invalid JWT Token'});
        return
    } else {
        jwt.verify(token, secret_key, (error, payload) => {
            if (error) {
                response.status(401).json({error: 'Invalid JWT Token'});
                return
            } else {
                request.user = payload;
                next();
            }
        })
    }
};

//Get all tasks
router.get('/', authenticateToken, async (request,response)=>{
    const db = request.app.locals.db;
    const userId = request.user.userId;

    const getTasksQuery = `
    SELECT *
    FROM tasks
    WHERE user_id = ?;
    `;

    const dbTasks = await db.all(getTasksQuery, [userId]);
    response.status(200).json(dbTasks);
});

//Create new task
router.post('/', authenticateToken, async (request,response)=>{
    const db = request.app.locals.db;
    const userId = request.user.userId;

    const {title, description, priority, dueDate, status} = request.body


    const createTaskQuery = `
    INSERT INTO tasks (title, description, priority, due_date, status, user_id)
    VALUES (?, ?, ?, ?, ?, ?);
    `;

    await db.run(createTaskQuery, [title, description, priority, dueDate, status, userId]);
    response.status(201).json('Task created successfully!');
});

//Update an existing task
router.put('/:id', authenticateToken, async (request,response)=>{
    const db = request.app.locals.db;
    const userId = request.user.userId;
    const {id} = request.params

    const existingTaskQuery = `
    SELECT * FROM tasks where id = ? and user_id = ?;
    `;

    const dbExistingTask = await db.get(existingTaskQuery, [id, userId])

    if (!dbExistingTask){
        response.status(400).json({error:'Task not found'});
    }

    const {
        title = dbExistingTask.title,
        description = dbExistingTask.description, 
        priority = dbExistingTask.priority, 
        dueDate = dbExistingTask.due_date, 
        status = dbExistingTask.status
    } = request.body

    const updateTaskQuery = `
    UPDATE tasks
    SET title = ?, description = ?, priority = ?, due_date = ?, status = ?
    WHERE id = ? and user_id = ?;
    `;

    const dbUpdateTask = await db.run(updateTaskQuery, [title, description, priority, dueDate, status, id, userId]);
    response.status(200).json({message: 'Task updated successfully!'}); 
});

//Delete a task
router.delete('/:id', authenticateToken, async (request, response) =>{
    const db = request.app.locals.db;
    const userId = request.user.userId;
    const {id} = request.params

    const deleteTaskQuery = `
    DELETE FROM tasks WHERE id = ? and user_id = ?;
    `;

    const dbDeleteTask = await db.run(deleteTaskQuery, [id, userId]);
    if (dbDeleteTask.changes === 0) {
        response.status(400).json({error:'Task not found'});
    } else {
        response.status(200).json({ message: 'Task deleted successfully!' })
    }
})

module.exports = router