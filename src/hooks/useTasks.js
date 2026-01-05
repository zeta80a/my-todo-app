// p244=>p248
// カスタムフック： ローカルストレージにアクセス
// コンポーネント側はこのフックのステータスと関数（セッター）を使ってローカルストレージを操作する。
import { useLocalStorageState } from "./useLocalStorageState";

export function useTasks() {
  const [taskList, setTaskList] = useLocalStorageState("taskList", []);
  // 状態がゴミ箱以外を抽出
  const activeTaskList = taskList.filter(({ status }) => status != "trashed");

  /**
   * titleで指定されるタスクをタスクリストに追加（つまりタスク作成）
   * タスクのプロパティはid,title,status
   * @param {string} title タイトル
   */
  const createTask = (title) => {
    setTaskList((prevTaskList) => {
      const newTask = {
        id: Date.now(),
        title,
        status: "notStarted",
      };
      return [...prevTaskList, newTask];
    });
  };

  // タスクを更新する
  /**
   *
   * @param {*} id タスクのid
   * @param {*} updatedTask  タスクのプロパティはid,title,statusの３つ。このプロパティはその内の更新されたプロパティを格納する。
   */
  const updateTask = (id, updatedTask) => {
    setTaskList((prevTaskList) => {
      return prevTaskList.map((task) => (task.id === id ? { ...task, ...updatedTask } : task));
    });
  };

  // ゴミ箱のタスク一覧
  const trashedTaskList = taskList.filter(({ status }) => status === "trashed");
  // debug
  console.log("** useTaks:trashedTaskList = ", trashedTaskList);
  console.log("** useTaks:trashedTaskList.length = ", trashedTaskList.length);

  // タスクを削除する
  const deleteTask = (id) => {
    setTaskList((prevTaskList) => {
      return prevTaskList.filter((task) => task.id !== id);
    });
  };

  // ゴミ箱のタスクを全て削除する
  // const deleteAllTrashedTasks = () => {
  //   setTaskList((prevTaskList) => {
  //     return prevTaskList.filter((task) => task.status !== "trashed");
  //   });
  // };
  // 状態が"trashed"以外をTaskListにセット。つまり"trashed"がTaskListから削除されたことになる。
  const deleteAllTrashedTasks = () => {
    setTaskList((prevTaskList) => prevTaskList.filter((task) => task.status !== "trashed"));
  };

  return {
    activeTaskList,
    createTask,
    updateTask,
    trashedTaskList,
    deleteTask,
    deleteAllTrashedTasks,
  };
}
