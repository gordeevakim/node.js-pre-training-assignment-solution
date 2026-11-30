import { Todo, NewTodo, TodoStatus } from './types';

let nextId = 1;

export function createTodo(input: Omit<NewTodo, 'status'> & { status?: TodoStatus }): Todo {

  const object : Todo = {

    title : input.title,
    status : TodoStatus.PENDING,
    description : input.description??'',
    id:nextId,
    createdAt: new Date(),

  }
nextId++;
  return object;
}
