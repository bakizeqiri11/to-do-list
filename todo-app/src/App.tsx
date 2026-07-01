import { ConfigProvider } from "antd";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { Provider } from "react-redux";
import store from "./store/store";



function App() {
  return (
    <ConfigProvider>
      <Provider store={store}>

          <RouterProvider router={router} />
      </Provider>

    </ConfigProvider>
  );
}

export default App;