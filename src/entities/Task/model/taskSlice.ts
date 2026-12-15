import {PayloadAction, createSlice} from '@reduxjs/toolkit';

import {MOCK_TASKS} from './mockTasks';
import {TaskState} from './types';

const initialState: TaskState = {
  items: MOCK_TASKS,
};

const taskSlice = createSlice({
  name: 'task',
  initialState,
  reducers: {
    setTaskCompleted: (
      state,
      action: PayloadAction<{id: string; completed: boolean}>,
    ) => {
      const task = state.items.find(item => item.id === action.payload.id);

      if (task) {
        task.completed = action.payload.completed;
      }
    },
  },
});

export const {setTaskCompleted} = taskSlice.actions;
export const taskReducer = taskSlice.reducer;

export const selectTasks = (state: {task: TaskState}) => state.task.items;
export const selectCompletedTasksCount = (state: {task: TaskState}) =>
  state.task.items.filter(item => item.completed).length;
export const selectTasksCount = (state: {task: TaskState}) =>
  state.task.items.length;
export const selectTasksProgress = (state: {task: TaskState}) => {
  const total = state.task.items.length;

  if (total === 0) {
    return 0;
  }

  return state.task.items.filter(item => item.completed).length / total;
};
