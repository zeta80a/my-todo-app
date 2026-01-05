//p247
import { ArchiveRestore, Trash2 } from "lucide-react";

export function TrashedTaskItem({ task, onRestore, onDelete }) {
  console.log("** TrashedTaskItem:task=", task);

  return (
    <div className="flex items-center justify-between gap-3 rounded bg-slate-200 px-4 py-2">
      <p>{task.title}</p>
      <div className="flex items-cneter gap-2">
        <button
          // ゴミ箱から復元
          type="button"
          className="rounded bg-gray-200 p-2 transition-colors hover:bg-gray-300"
          onClick={() =>
            onRestore(task.id, {
              status: "nonStarted", // ステータスを未着手で復元
            })
          }
          arial-label={`タスク${task.title}をゴミ箱から復元する`}
        >
          <ArchiveRestore className="size-5 text-gray-500" />
        </button>
        <button
          // ゴミ箱から削除
          type="button"
          className="rounded bg-gray-200 p-2 transition-colors hover:bg-gray-300"
          onClick={() => onDelete(task.id)}
          aria-label={`タスク ${task.title}を完全に削除`}
        >
          <Trash2 className="size-5 text-gray-500" />
        </button>
      </div>
    </div>
  );
}
