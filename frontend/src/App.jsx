import { BrowserRouter, Route, Routes } from "react-router-dom";

import Layout from "./dashboard/templates/Layout";
import Consultor from "./dashboard/components/Consultor";




function App() {


  return (

    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout/>}>
          <Route index element={<Consultor/>} />
          {/* <Route path="teacherManager" element={<TeacherManager />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>

  )
}

export default App
