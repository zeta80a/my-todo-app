//p221 タスク一覧
//p226 useState追加
//p245 useTaskフックに置換
//import { useEffect, useState } from "react";
// import { dummyTaskList } from "../data/dummyTaskList";
import { TaskItem } from "./TaskItem";
import { CreateTaskForm } from "./CreateTaskForm";
import { useTasks } from "../hooks/useTasks";

export function TaskList() {
  const { activeTaskList, createTask, updateTask } = useTasks();

  return (
    <div className="relative">
      <div className="sticky top-0 flex flex-col items-end gap-2 bg-slate-100 px-10 py-5">
        <div className="w-full">
          <CreateTaskForm onSubmit={createTask} />
        </div>
        <div className="space-y-3 px-10 pb-10">
          {activeTaskList.length === 0 ? (
            // タスクが0件の場合はフォールバックを表示
            <p className="text-center text-sm">タスクがありません。</p>
          ) : (
            activeTaskList.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onChange={updateTask} //onChangeでupdateTaskを実行
              /> // 各タスクアイテムを表示
            ))
          )}
        </div>
      </div>
    </div>
  );
}
