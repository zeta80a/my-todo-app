import { cva } from "class-variance-authority";
import { Trash2, BookCheck } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

//サイドメニュー定義
const sideMenu = [
  {
    path: "/",
    label: "タスク一覧",
    icon: <BookCheck />,
  },
  {
    path: "/trash",
    label: "ゴミ箱",
    icon: <Trash2 />,
  },
];

//メニューリンクのスタイル、バリエーションを定義
const linkVariants = cva("flex items-center gap-2 rounded px-5 py-3", {
  variants: {
    active: {
      true: "bg-blue-400 text-white",
      false: "hover:bg-slate-100",
    },
  },
});

export function AppLayout({ children }) {
  const { pathname } = useLocation(); //現在のURLパス取得
  return (
    <div className="flex min-h-screen">
      <div className="flex min-w-64 flex-col gap-5 p-6">
        {/* <div className="min-w-64 flex-col gap-5 p-6"> */}
        <h1 className="text-3xl">Todo App</h1>
        <nav>
          <ul className="flex flex-col gap-2">
            {sideMenu.map(({ path, label, icon }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={linkVariants({ active: pathname === path })}
                  // navigation[x].pathと現在のURLパスを比較してアクティブ表示を切り替え
                >
                  {icon}
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <main className="mx-auto h-screen flex-1 overflow-auto overscroll-none bg-slate-100">
        {/* 各ページ毎のコンテンツをここに表示 */}
        {children}
      </main>
    </div>
  );
}
