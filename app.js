require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors('*'));

let todos = [
//inmemory custom array api
        {id: 1, task: 'Finish week4 tutorials', complwted: false },
        {id: 2, task: 'deploy api today', completed: true},
];

//GET ALL METHOD
app.get('/todos', (req,res) => res.status(200).json(todos));

//POST NEW METHOD
app.post('/todos', (req,res) => {
        const {task} = req.body;
        if (!task) return res.status(400).json({error:'task required'});
        const newTodo = {id: todos.length+1, task, completed: false};
        todos.push(newTodo);
        res.status(201).json(newTodo);
});

//GET ONE METHOD
app.get('/todos/:id', (req,res) => {
        const id = parseInt(req.params.id);
        const todo = todos.find((t) => t.id=== id);
        if (!todo) return res.status(400).json({error:'not found'});
        res.status(200).json(todo);
});

//PATCH OR UPDATE  A RECORD METHOD
app.patch('/todos/:id',(req,res) => {
        const id = parseInt(req.params.id);
        const todo = todos.find((t) => t.id === id);
        if (!todo) return res.status(404).json({error:'not found'});
        Object.assign(todo,req.body);
        res.status(200).json(todo);
});

//DELETE  A RECORD METHODE
app.delete('/todos/:id',(req,res) => {
        const id = parseInt(req.params.id);
        const lenBefore = todos.length;
        todos = todos.filter((t) => t.id !== id);
        if (todos.length === lenBefore)
                return res.status(401).json({error:'not found'});
        res.status(200).send();
});

const PORT = process.env.PORT ||3000
app.listen(PORT,() =>
        console.log(`API TODO LISTENING ON port ${PORT}`));
