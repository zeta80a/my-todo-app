// p210 react router
import { createBrowserRouter, Link, Outlet, RouterProvider } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import { TaskList } from "./components/TaskList";
import CounterComponent from "./sample/CounterComponent";
import ThemeTogglerApp from "./sample/ThemeTogglerApp";
import { TrashedTaskList } from "./components/TrashedTaskList";

const router = createBrowserRouter(
  [
    {
      element: (
        // AppLayoutでOutletをラップ
        // Outletにはchildrenのオブジェクトが、アクセスされたpathに応じたコンポーネントに置き換えられる。
        // 例えば、アクセスされたpathが/であれば<Outlet />の箇所が<TaskList /> に置き換えられるイメージ
        <AppLayout>
          <Outlet />
        </AppLayout>
      ),
      children: [
        {
          path: "/",
          // タスク一覧表示
          element: <TaskList />,
        },
        {
          path: "/trash",
          // ゴミ箱を表示するよう変更
          element: <TrashedTaskList />,
        },
        // カスタムフックテスト用
        {
          path: "/counterComponent",
          element: <CounterComponent />,
        },
        // カスタムフックテスト用：ローカルストレージ
        {
          path: "/themetogglerapp",
          element: <ThemeTogglerApp />,
        },
      ],
    },
  ],
  {
    future: {
      v7_startTransition: true, // 👈 これが必要（ver.6.26.1 将来の機能追加の対応。(opt-in)）
    },
  },
);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

/* 最初のApp
// const router = createBrowserRouter([
//   {
//     element: <Outlet />,
//     children: [
//       {
//         // タスク一覧画面
//         path: "/",
//         element: (
//           <div>
//             <div>タスク一覧</div>
//             <Link to="trash">ゴミ箱へ</Link>
//           </div>
//         ),
//       },
//       {
//         //ゴミ箱
//         path: "/trash",
//         element: (
//           <div>
//             <div>ゴミ箱</div>
//             <Link to="/">タスク一覧へ</Link>
//           </div>
//         ),
//       },
//     ],
//   },
// ]);

// const App = () => {
//   return <RouterProvider router={router} />;
// };

// export default App;
*/

// import { useState } from "react";
// import reactLogo from "./assets/react.svg";
// import viteLogo from "/vite.svg";
// import "./App.css";

// function App() {
//   const [count, setCount] = useState(0);

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>count is {count}</button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
//     </>
//   );
// }

// export default App;
