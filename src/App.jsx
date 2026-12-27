import { Routes, Route } from 'react-router-dom'
import PublicLayout from './layouts/PublicLayout'
import Portfolio from './pages/Portfolio'
import Project from './pages/Project'

export default function App() {
  return <Routes>
    <Route element={<PublicLayout />}>
      <Route index element={<Portfolio />} />
      <Route path="/projects/:id" element={<Project />} />
    </Route>
  </Routes>
}