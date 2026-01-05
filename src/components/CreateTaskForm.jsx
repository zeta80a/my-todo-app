//p225
import { Plus } from "lucide-react";
import { useRef } from "react";

/**
 * タスクを作るフォーム
 * @param {*} onSubmit コールバック関数でcreateTaskを渡す。
 * @returns 入力領域とサブミットボタンを持つjsxを返す。
 */
export function CreateTaskForm({ onSubmit }) {
  console.log("CreateTaskForm!!");
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputRef.current) {
      console.log("inputRef.current がundefined");
      return;
    }

    // inputの値を取得
    const inputValue = inputRef.current?.value.trim();
    if (!inputValue) {
      console.log("スペース等の空文字入力");
      return;
    }

    // タスクを作成
    // onSubmitは親コンポーネントで定義されている。
    onSubmit(inputValue);

    //入力値をリセット
    inputRef.current.value = "";
  };

  return (
    <form className="flex gap-0.5" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        placeholder="新しいタスクを入力して下さい。"
        className="grow rounded-s border border-gray-300 p-2 bg-white"
      />
      <button
        type="submit"
        className="rounded-e bg-blue-600 p-2 transition-colors hover:bg-blue-800 disabled:cursor-not-allowed disabled:bg-gray-400"
        arial-label={"タスクを作成する。"}
      >
        <Plus className="text-white" />
      </button>
    </form>
  );
}
