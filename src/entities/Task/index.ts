export type {Task, TaskState} from './model/types';
export {
  selectCompletedTasksCount,
  selectTasks,
  selectTasksCount,
  selectTasksProgress,
  setTaskCompleted,
  taskReducer,
} from './model/taskSlice';
export {TaskItem} from './ui/TaskItem';
export {TaskProgress} from './ui/TaskProgress';
