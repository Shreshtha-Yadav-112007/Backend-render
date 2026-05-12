-- An unique index was added to the 'email' field in 'User' model since users are frequently searched for using their emails and the emails are also unique to each user.

Example comparison of before and after the unique index: Before -> 1000 ms (Had to look in the entire database a.k.a collscan)
                                                         After -> 10 ms (Thanks to the index, the lookup became much faster)

-- An index was added to the 'userId' field in 'Task' model since tasks are frequently filtered using taskIds.

-- A compound index has been added to the 'status' and 'priority' fields in the 'Task' model since these two are frequently used to filter tasks in the database.

-- Endpoints which require filtering, sorting, or looked up frequently can greatly benefit from these indexes.