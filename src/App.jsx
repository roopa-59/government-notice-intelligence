import NoticeDetails from "./components/NoticeDetails";
import Main from "./components/Main";
import {Routes,Route} from "react-router";
import Notices from "./components/Notices";
import Layout from "./components/Layout";
import {NoticeProvider} from "./context/NoticeContext";

function App() {
  return (
    <NoticeProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Main />} />
          <Route path="/notices" element={<Notices />}>
            <Route path=":id" element = {<NoticeDetails />} />
          </Route>
        </Route>
      </Routes>
    </NoticeProvider>
  )
}

export default App
