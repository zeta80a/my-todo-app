// p243
import { useState } from "react";

/**
 * カスタムフック：ローカルストレージとReact stateを同期します。
 * なお、ローカルストレージに格納されたデータはユーザがキャッシュ削除など手動で削除しない限り残る
 * @param {string} key - ローカルストレージで使用するキー
 * @param {any} initialValue - 初期値
 * @returns {[any, function]} - [state, setState] setState:ローカルストレージ内の連想配列のキー値で指定される値にセットする関数
 */
export function useLocalStorageState(key, initialValue) {
  const [state, setState] = useState(() => {
    //ローカルストレージから初期値を取得
    const storedValue = localStorage.getItem(key);
    return storedValue ? JSON.parse(storedValue) : initialValue;
  });

  const setLocalStorageState = (value) => {
    setState((prevState) => {
      const newState =
        // typeof はjavascriptの演算子
        // 関数の場合、現在の状態を引数にして呼び出し
        typeof value === "function" ? value(prevState) : value;
      // ローカルストレージに新しい状態を保存
      localStorage.setItem(key, JSON.stringify(newState));
      // 新しい状態を返して状態を更新
      return newState;
    });
  };

  return [state, setLocalStorageState];
}
