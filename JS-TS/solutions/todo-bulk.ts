import { Todo, TodoStatus } from './types';

export function toggleAll(state: Todo[], completed: boolean): Todo[] {
      return state.map(function(item) {
      if (completed) {
      return { ...item, status: TodoStatus.COMPLETED };
    } else {
      return { ...item, status: TodoStatus.PENDING };
    }
  })
  
}

export function clearCompleted(state: Todo[]): Todo[] {
  return state.filter((item)=>item.status==TodoStatus.PENDING);
  
}

export function countByStatus(state: Todo[], status: TodoStatus): number {
  return state.reduce(function(accumulator, currentValue){

    if(currentValue.status==status){return accumulator+1;}
    return accumulator;

  },0 )
  
}
