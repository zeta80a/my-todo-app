// p.250
import { Trash2 } from "lucide-react";
import { useTasks } from "../hooks/useTasks";
import { TrashedTaskItem } from "./TrashedTaskItem";

export function TrashedTaskList() {
  const { trashedTaskList, updateTask, deleteTask, deleteAllTrashedTasks } = useTasks();

  return (
    <div className="relative">
      <div className="sticky top-0 flex justify-end bg-slate-100 px-10 py-5">
        <button
          // ゴミ箱を空にするボタン
          onClick={deleteAllTrashedTasks}
          className="flex items-center gap-1 rounded-md p-2 text-sm text-red-500 transition-colors hover:bg-red-50 disabled:cursor-not-allowed"
          disabled={trashedTaskList.length === 0}
        >
          <Trash2 className="size-4" />
          ゴミ箱を空にする
        </button>
      </div>
      <div className="space-y-3 px-10 pb-10">
        {trashedTaskList.length === 0 && (
          <p className="text-center text-sm">ゴミ箱にタスクはありません。</p>
        )}
        {trashedTaskList.map((task) => (
          // ゴミ箱のタスクを一覧表示
          <TrashedTaskItem
            key={task.id}
            task={task}
            // タスクの復元・削除
            onRestore={updateTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  );
}
