// p239 ThemeToggler
import { useState } from "react";

// ローカルストレージを使った状態管理
const useLocalStorageState = (key, initialValue) => {
  // setState:ローカルストレージの連想キーがkeyの値をstateに設定
  const [state, setState] = useState(() => {
    // ローカルストレージの連想キーがkeyの値をstoredValueに格納
    const storedValue = localStorage.getItem(key);
    console.log("**** useLocalStorageState:storedValue=", storedValue);
    return storedValue ? JSON.parse(storedValue) : initialValue;
  });
  // valueの値をkeyに設定
  const setLocalStorageState = (value) => {
    setState(value);
    localStorage.setItem(key, JSON.stringify(value));
  };

  return [state, setLocalStorageState];
};

const ThemeToggler = () => {
  const [theme, setTheme] = useLocalStorageState("theme", "light");

  return (
    <>
      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className="grow rounded-s border border-gray-300 p-2 bg-white"
      >
        Toggle Theme
      </button>{" "}
      子コンポーネントのtheme={theme}
    </>
  );
};

// 【重要】 Reactの大原則
// themeは、親コンポーネントと子コンポーネントで定義されているが、
// 別ものとして扱われる。
// つまり、子コンポーネントでthemeを更新しても親コンポーネントの
// themeは更新されないので画面はそのまま。
// ステートが変わると再描画されるのは、そのステートを保持しているコンポーネント「だけ」。
const ThemeTogglerApp = () => {
  // const [theme, setTheme] = useLocalStorageState("theme", "light");
  const [theme, _] = useLocalStorageState("theme", "light");

  return (
    <div>
      <p>Current Theme: {theme}</p>
      <ThemeToggler />
    </div>
  );
};

export default ThemeTogglerApp;
