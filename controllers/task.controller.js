const Task = require('../models/task.model');

let cache = {
    data: null,
    timestamp: null
};

const getTasks = async(req,res) => {
    try{
        if(cache.data && Date.now() - cache.timestamp < 60000){
            return res.json({
                source: `cache`,
                data: cache.data
            });
        };

        const tasks = await Task.find({});

        cache = {
            data: tasks,
            timestamp: Date.now()
        };

        res.json({
            source: `database`,
            data: tasks
        });
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

const createTask = async(req,res) => {
    try{
        const task = await Task.create(req.body);

        cache.data = null;

        res.json(task);
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

const updateTask = async(req,res) => {
    try{
        const task = await Task.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new: true}
        );

        cache.data = null;

        res.json(task);
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
}

module.exports = {
    getTasks,
    createTask,
    updateTask
};